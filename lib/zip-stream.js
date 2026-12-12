'use strict';

const fs = require('fs');

// Standard IEEE 802.3 CRC-32 lookup table
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32Update(crc, buf) {
  let c = (crc ^ 0xffffffff) >>> 0;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function toDosDateTime(date) {
  const d = date instanceof Date ? date : new Date();
  const year = Math.max(1980, d.getFullYear());
  const dosTime =
    ((d.getHours() & 0x1f) << 11) |
    ((d.getMinutes() & 0x3f) << 5) |
    ((d.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((d.getMonth() + 1) & 0x0f) << 5) |
    (d.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function writeOut(stream, buffer) {
  return new Promise((resolve, reject) => {
    if (stream.destroyed || stream.writableEnded) {
      return reject(new Error('Output stream closed'));
    }
    const ok = stream.write(buffer, (err) => {
      if (err) reject(err);
    });
    if (ok) {
      resolve();
    } else {
      const onDrain = () => {
        cleanup();
        resolve();
      };
      const onClose = () => {
        cleanup();
        reject(new Error('Output stream closed'));
      };
      const onError = (err) => {
        cleanup();
        reject(err);
      };
      const cleanup = () => {
        stream.off('drain', onDrain);
        stream.off('close', onClose);
        stream.off('error', onError);
      };
      stream.once('drain', onDrain);
      stream.once('close', onClose);
      stream.once('error', onError);
    }
  });
}

const MAX_UINT32 = 0xffffffff;
const MAX_UINT16 = 0xffff;

/**
 * Streams a list of entries ({ zipPath, fullPath, isDirectory, size, mtime })
 * as an uncompressed (STORE) ZIP/ZIP64 archive to `outStream`.
 * Reads each file only once using streaming CRC32 + Data Descriptor.
 */
async function streamZipArchive(entries, outStream, signal) {
  let offset = 0n;
  const centralRecords = [];

  for (const entry of entries) {
    if (signal && signal.aborted) {
      throw new Error('Transfer aborted');
    }

    const cleanName = entry.zipPath.replace(/\\/g, '/').replace(/^\/+/, '');
    const finalName = entry.isDirectory
      ? (cleanName.endsWith('/') ? cleanName : cleanName + '/')
      : cleanName;

    const nameBuf = Buffer.from(finalName, 'utf8');
    const { dosTime, dosDate } = toDosDateTime(entry.mtime);
    const localOffset = offset;

    if (entry.isDirectory) {
      // Directory entry: no data, no data descriptor needed
      const flags = 0x0800; // UTF-8 filename
      const localHeader = Buffer.alloc(30 + nameBuf.length);
      localHeader.writeUInt32LE(0x04034b50, 0);
      localHeader.writeUInt16LE(20, 4); // version 2.0
      localHeader.writeUInt16LE(flags, 6);
      localHeader.writeUInt16LE(0, 8); // STORE
      localHeader.writeUInt16LE(dosTime, 10);
      localHeader.writeUInt16LE(dosDate, 12);
      localHeader.writeUInt32LE(0, 14); // crc32
      localHeader.writeUInt32LE(0, 18); // comp size
      localHeader.writeUInt32LE(0, 22); // uncomp size
      localHeader.writeUInt16LE(nameBuf.length, 26);
      localHeader.writeUInt16LE(0, 28); // extra len
      nameBuf.copy(localHeader, 30);

      await writeOut(outStream, localHeader);
      offset += BigInt(localHeader.length);

      centralRecords.push({
        nameBuf,
        dosTime,
        dosDate,
        flags,
        crc: 0,
        size: 0n,
        localOffset,
        isDirectory: true,
        versionNeeded: 20,
      });
      continue;
    }

    const expectedSize = BigInt(entry.size || 0);
    const needsZip64Size = expectedSize >= BigInt(MAX_UINT32);
    const flags = 0x0808; // Bit 3 (data descriptor) + Bit 11 (UTF-8)
    const versionNeeded = needsZip64Size ? 45 : 20;

    // If ZIP64 size, include ZIP64 extra field (0x0001) placeholder in local header
    const localExtra = needsZip64Size ? Buffer.alloc(20) : Buffer.alloc(0);
    if (needsZip64Size) {
      localExtra.writeUInt16LE(0x0001, 0);
      localExtra.writeUInt16LE(16, 2);
      localExtra.writeBigUInt64LE(0n, 4);
      localExtra.writeBigUInt64LE(0n, 12);
    }

    const localHeader = Buffer.alloc(30 + nameBuf.length + localExtra.length);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(versionNeeded, 4);
    localHeader.writeUInt16LE(flags, 6);
    localHeader.writeUInt16LE(0, 8); // STORE
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(0, 14); // crc32 in descriptor
    localHeader.writeUInt32LE(needsZip64Size ? MAX_UINT32 : 0, 18);
    localHeader.writeUInt32LE(needsZip64Size ? MAX_UINT32 : 0, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(localExtra.length, 28);
    nameBuf.copy(localHeader, 30);
    localExtra.copy(localHeader, 30 + nameBuf.length);

    await writeOut(outStream, localHeader);
    offset += BigInt(localHeader.length);

    let crc = 0;
    let actualSize = 0n;

    await new Promise((resolve, reject) => {
      const rs = fs.createReadStream(entry.fullPath, { highWaterMark: 256 * 1024 });
      let aborted = false;

      const onAbort = () => {
        aborted = true;
        rs.destroy(new Error('Transfer aborted'));
      };
      if (signal) {
        signal.addEventListener('abort', onAbort, { once: true });
      }

      rs.on('data', async (chunk) => {
        if (aborted) return;
        rs.pause();
        try {
          crc = crc32Update(crc, chunk);
          actualSize += BigInt(chunk.length);
          await writeOut(outStream, chunk);
          if (!aborted) rs.resume();
        } catch (err) {
          rs.destroy(err);
        }
      });

      rs.on('end', () => {
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve();
      });

      rs.on('error', (err) => {
        if (signal) signal.removeEventListener('abort', onAbort);
        reject(err);
      });
    });

    offset += actualSize;

    // Write Data Descriptor
    const useZip64Desc = needsZip64Size || actualSize >= BigInt(MAX_UINT32);
    const desc = Buffer.alloc(useZip64Desc ? 24 : 16);
    desc.writeUInt32LE(0x08074b50, 0);
    desc.writeUInt32LE(crc >>> 0, 4);
    if (useZip64Desc) {
      desc.writeBigUInt64LE(actualSize, 8);
      desc.writeBigUInt64LE(actualSize, 16);
    } else {
      desc.writeUInt32LE(Number(actualSize), 8);
      desc.writeUInt32LE(Number(actualSize), 12);
    }

    await writeOut(outStream, desc);
    offset += BigInt(desc.length);

    centralRecords.push({
      nameBuf,
      dosTime,
      dosDate,
      flags,
      crc: crc >>> 0,
      size: actualSize,
      localOffset,
      isDirectory: false,
      versionNeeded: useZip64Desc ? 45 : 20,
    });
  }

  // Write Central Directory
  const cdStartOffset = offset;
  let cdSize = 0n;

  for (const rec of centralRecords) {
    const needZ64Size = rec.size >= BigInt(MAX_UINT32);
    const needZ64Offset = rec.localOffset >= BigInt(MAX_UINT32);

    const extraParts = [];
    if (needZ64Size) {
      const b = Buffer.alloc(16);
      b.writeBigUInt64LE(rec.size, 0);
      b.writeBigUInt64LE(rec.size, 8);
      extraParts.push(b);
    }
    if (needZ64Offset) {
      const b = Buffer.alloc(8);
      b.writeBigUInt64LE(rec.localOffset, 0);
      extraParts.push(b);
    }

    let extraBuf = Buffer.alloc(0);
    if (extraParts.length > 0) {
      const payload = Buffer.concat(extraParts);
      extraBuf = Buffer.alloc(4 + payload.length);
      extraBuf.writeUInt16LE(0x0001, 0);
      extraBuf.writeUInt16LE(payload.length, 2);
      payload.copy(extraBuf, 4);
    }

    const versionNeeded = (needZ64Size || needZ64Offset || rec.versionNeeded === 45) ? 45 : 20;
    const cdHeader = Buffer.alloc(46 + rec.nameBuf.length + extraBuf.length);
    cdHeader.writeUInt32LE(0x02014b50, 0);
    cdHeader.writeUInt16LE((3 << 8) | 45, 4); // Unix + spec 4.5
    cdHeader.writeUInt16LE(versionNeeded, 6);
    cdHeader.writeUInt16LE(rec.flags, 8);
    cdHeader.writeUInt16LE(0, 10); // STORE
    cdHeader.writeUInt16LE(rec.dosTime, 12);
    cdHeader.writeUInt16LE(rec.dosDate, 14);
    cdHeader.writeUInt32LE(rec.crc >>> 0, 16);
    cdHeader.writeUInt32LE(needZ64Size ? MAX_UINT32 : Number(rec.size), 20);
    cdHeader.writeUInt32LE(needZ64Size ? MAX_UINT32 : Number(rec.size), 24);
    cdHeader.writeUInt16LE(rec.nameBuf.length, 28);
    cdHeader.writeUInt16LE(extraBuf.length, 30);
    cdHeader.writeUInt16LE(0, 32); // comment len
    cdHeader.writeUInt16LE(0, 34); // disk start
    cdHeader.writeUInt16LE(0, 36); // internal attrs
    // External attrs: Unix permissions + DOS directory flag
    const extAttrs = rec.isDirectory
      ? (((0o40755 << 16) >>> 0) | 0x10) >>> 0
      : ((0o100644 << 16) >>> 0);
    cdHeader.writeUInt32LE(extAttrs, 38);
    cdHeader.writeUInt32LE(needZ64Offset ? MAX_UINT32 : Number(rec.localOffset), 42);
    rec.nameBuf.copy(cdHeader, 46);
    extraBuf.copy(cdHeader, 46 + rec.nameBuf.length);

    await writeOut(outStream, cdHeader);
    cdSize += BigInt(cdHeader.length);
    offset += BigInt(cdHeader.length);
  }

  const totalEntries = BigInt(centralRecords.length);
  const needZip64Eocd =
    totalEntries >= BigInt(MAX_UINT16) ||
    cdSize >= BigInt(MAX_UINT32) ||
    cdStartOffset >= BigInt(MAX_UINT32);

  if (needZip64Eocd) {
    const zip64EocdOffset = offset;
    const z64Eocd = Buffer.alloc(56);
    z64Eocd.writeUInt32LE(0x06064b50, 0);
    z64Eocd.writeBigUInt64LE(44n, 4); // size of remaining fields
    z64Eocd.writeUInt16LE(45, 12); // version made by
    z64Eocd.writeUInt16LE(45, 14); // version needed
    z64Eocd.writeUInt32LE(0, 16); // disk number
    z64Eocd.writeUInt32LE(0, 20); // cd start disk
    z64Eocd.writeBigUInt64LE(totalEntries, 24);
    z64Eocd.writeBigUInt64LE(totalEntries, 32);
    z64Eocd.writeBigUInt64LE(cdSize, 40);
    z64Eocd.writeBigUInt64LE(cdStartOffset, 48);
    await writeOut(outStream, z64Eocd);
    offset += 56n;

    const z64Loc = Buffer.alloc(20);
    z64Loc.writeUInt32LE(0x07064b50, 0);
    z64Loc.writeUInt32LE(0, 4);
    z64Loc.writeBigUInt64LE(zip64EocdOffset, 8);
    z64Loc.writeUInt32LE(1, 16);
    await writeOut(outStream, z64Loc);
    offset += 20n;
  }

  // Standard End of Central Directory
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(totalEntries >= BigInt(MAX_UINT16) ? MAX_UINT16 : Number(totalEntries), 8);
  eocd.writeUInt16LE(totalEntries >= BigInt(MAX_UINT16) ? MAX_UINT16 : Number(totalEntries), 10);
  eocd.writeUInt32LE(cdSize >= BigInt(MAX_UINT32) ? MAX_UINT32 : Number(cdSize), 12);
  eocd.writeUInt32LE(cdStartOffset >= BigInt(MAX_UINT32) ? MAX_UINT32 : Number(cdStartOffset), 16);
  eocd.writeUInt16LE(0, 20);
  await writeOut(outStream, eocd);
}

module.exports = { streamZipArchive };
