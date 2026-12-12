(function (root) {
  'use strict';

  // GF(256) with primitive polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1)
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    EXP[i] = EXP[i - 255];
  }

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEC(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(data.length + ecLen);
    rem.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const coef = rem[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          rem[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return Array.from(rem.slice(data.length));
  }

  // ISO/IEC 18004 EC Level M parameters for Versions 1..6 (Byte mode)
  const VERSIONS_M = [
    null,
    { ver: 1, size: 21, dataBytes: 16, ecPerBlock: 10, blocks: 1, align: [] },
    { ver: 2, size: 25, dataBytes: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
    { ver: 3, size: 29, dataBytes: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
    { ver: 4, size: 33, dataBytes: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] },
    { ver: 5, size: 37, dataBytes: 86, ecPerBlock: 24, blocks: 2, align: [6, 30] },
    { ver: 6, size: 41, dataBytes: 108, ecPerBlock: 16, blocks: 4, align: [6, 34] },
  ];

  function encodeBytesToCodewords(bytes) {
    const spec = VERSIONS_M.find((v) => v && bytes.length <= Math.floor((v.dataBytes * 8 - 12) / 8));
    if (!spec) throw new Error('Text too long for QR V1-V6 M');

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Byte mode indicator (0100) + 8-bit length
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);

    const maxBits = spec.dataBytes * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i + b];
      dataCodewords.push(byte);
    }

    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < spec.dataBytes) {
      dataCodewords.push(padBytes[padIdx++ % 2]);
    }

    // Split into blocks & compute Reed-Solomon EC
    const blockSize = spec.dataBytes / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = dataCodewords.slice(b * blockSize, (b + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeEC(slice, spec.ecPerBlock));
    }

    const interleaved = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < spec.blocks; b++) interleaved.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i++) {
      for (let b = 0; b < spec.blocks; b++) interleaved.push(ecBlocks[b][i]);
    }

    return { spec, codewords: interleaved };
  }

  function createEmptyMatrix(size) {
    const mod = Array.from({ length: size }, () => new Int8Array(size));
    const func = Array.from({ length: size }, () => new Uint8Array(size));
    return { mod, func, size };
  }

  function setFunctionModule(m, r, c, dark) {
    m.mod[r][c] = dark ? 1 : 0;
    m.func[r][c] = 1;
  }

  function placeFinder(m, row, col) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = row + dr;
        const c = col + dc;
        if (r < 0 || r >= m.size || c < 0 || c >= m.size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunctionModule(m, r, c, inOuter && (onBorder || inCore));
      }
    }
  }

  function placeAlignment(m, row, col) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
        setFunctionModule(m, row + dr, col + dc, dark);
      }
    }
  }

  function drawFunctionPatterns(m, spec) {
    const s = m.size;
    placeFinder(m, 0, 0);
    placeFinder(m, 0, s - 7);
    placeFinder(m, s - 7, 0);

    // Timing patterns
    for (let i = 8; i < s - 8; i++) {
      setFunctionModule(m, 6, i, i % 2 === 0);
      setFunctionModule(m, i, 6, i % 2 === 0);
    }

    // Alignment patterns
    if (spec.align.length >= 2) {
      for (const r of spec.align) {
        for (const c of spec.align) {
          if ((r === 6 && c === 6) || (r === 6 && c === s - 7) || (r === s - 7 && c === 6)) continue;
          placeAlignment(m, r, c);
        }
      }
    }

    // Dark module
    setFunctionModule(m, s - 8, 8, true);

    // Reserve format info slots
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        setFunctionModule(m, 8, i, false);
        setFunctionModule(m, i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      setFunctionModule(m, 8, s - 1 - i, false);
      if (i < 7) setFunctionModule(m, s - 1 - i, 8, false);
    }
  }

  function computeFormatBits(mask) {
    // EC Level M = 00
    const data = (0b00 << 3) | (mask & 0b111);
    let rem = data << 10;
    const poly = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= poly << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function drawFormatBits(m, mask) {
    const bits = computeFormatBits(mask);
    const s = m.size;
    for (let i = 0; i < 15; i++) {
      const dark = ((bits >>> i) & 1) === 1;
      // Copy 1: vertical top-left + bottom-left
      if (i < 6) setFunctionModule(m, i, 8, dark);
      else if (i < 8) setFunctionModule(m, i + 1, 8, dark);
      else setFunctionModule(m, s - 15 + i, 8, dark);

      // Copy 2: horizontal right + top-left
      if (i < 8) setFunctionModule(m, 8, s - 1 - i, dark);
      else if (i < 9) setFunctionModule(m, 8, 15 - i, dark);
      else setFunctionModule(m, 8, 14 - i, dark);
    }
  }

  function placeDataBits(m, codewords) {
    const bitStream = [];
    for (const cw of codewords) {
      for (let b = 7; b >= 0; b--) bitStream.push((cw >>> b) & 1);
    }
    let idx = 0;
    let up = true;
    for (let right = m.size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < m.size; step++) {
        const r = up ? m.size - 1 - step : step;
        for (let lr = 0; lr < 2; lr++) {
          const c = right - lr;
          if (!m.func[r][c]) {
            m.mod[r][c] = idx < bitStream.length ? bitStream[idx++] : 0;
          }
        }
      }
      up = !up;
    }
  }

  function applyMask(m, mask) {
    const s = m.size;
    for (let r = 0; r < s; r++) {
      for (let c = 0; c < s; c++) {
        if (m.func[r][c]) continue;
        let invert = false;
        switch (mask) {
          case 0: invert = (r + c) % 2 === 0; break;
          case 1: invert = r % 2 === 0; break;
          case 2: invert = c % 3 === 0; break;
          case 3: invert = (r + c) % 3 === 0; break;
          case 4: invert = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
          case 5: invert = ((r * c) % 2) + ((r * c) % 3) === 0; break;
          case 6: invert = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
          case 7: invert = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
        }
        if (invert) m.mod[r][c] ^= 1;
      }
    }
  }

  function penaltyScore(m) {
    const s = m.size;
    let score = 0;

    // Rule 1: runs of 5+ same color
    for (let r = 0; r < s; r++) {
      let run = 1;
      for (let c = 1; c < s; c++) {
        if (m.mod[r][c] === m.mod[r][c - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else {
          run = 1;
        }
      }
    }
    for (let c = 0; c < s; c++) {
      let run = 1;
      for (let r = 1; r < s; r++) {
        if (m.mod[r][c] === m.mod[r - 1][c]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else {
          run = 1;
        }
      }
    }

    // Rule 2: 2x2 blocks
    for (let r = 0; r < s - 1; r++) {
      for (let c = 0; c < s - 1; c++) {
        const v = m.mod[r][c];
        if (v === m.mod[r][c + 1] && v === m.mod[r + 1][c] && v === m.mod[r + 1][c + 1]) {
          score += 3;
        }
      }
    }

    // Rule 4: dark ratio
    let dark = 0;
    for (let r = 0; r < s; r++) {
      for (let c = 0; c < s; c++) dark += m.mod[r][c];
    }
    const pct = (dark * 100) / (s * s);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function generateMatrix(text) {
    const utf8 = typeof TextEncoder !== 'undefined'
      ? Array.from(new TextEncoder().encode(text))
      : Array.from(Buffer.from(text, 'utf8'));

    const { spec, codewords } = encodeBytesToCodewords(utf8);
    let bestMask = 0;
    let bestScore = Infinity;
    let bestMatrix = null;

    for (let mask = 0; mask < 8; mask++) {
      const m = createEmptyMatrix(spec.size);
      drawFunctionPatterns(m, spec);
      placeDataBits(m, codewords);
      applyMask(m, mask);
      drawFormatBits(m, mask);
      const sc = penaltyScore(m);
      if (sc < bestScore) {
        bestScore = sc;
        bestMask = mask;
        bestMatrix = m;
      }
    }

    return { size: spec.size, mask: bestMask, version: spec.ver, modules: bestMatrix.mod };
  }

  function renderSvg(text, pxSize = 140) {
    const { size, modules } = generateMatrix(text);
    const quiet = 2;
    const total = size + quiet * 2;
    let d = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (modules[r][c]) {
          d += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pxSize}" height="${pxSize}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${d}" fill="#0f172a"/></svg>`;
  }

  const api = { generateMatrix, renderSvg };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LocalShareQR = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
