# LocalShare Studio — Zero-Dependency Cross-Platform Wi-Fi Folder Transfer

> **Transfer multi-gigabyte folders between macOS and Windows over local Wi-Fi with 0% internet data usage, resumable chunked uploads, streaming ZIP64, and real-time browser telemetry.**

![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-blue)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Pure%20Node.js)-brightgreen)
![Protocol](https://img.shields.io/badge/Sync-SSE%20%2B%20Resumable%20Chunks-orange)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

## Key Engineering Highlights

- **Zero-Dependency Node.js Core:** Built purely on Node.js built-in modules (`http`, `fs`, `os`, `crypto`, `stream`) — starts instantly with no `npm install`.
- **Resumable Chunked Upload Engine (`/api/upload-status`, `/api/upload-chunk`):**
  - Files above 4 MB automatically stream in 8 MB chunks with deterministic upload IDs and offset verification (`409` resync), allowing interrupted Wi-Fi transfers to resume from the exact byte offset.
  - Smaller files stream directly to atomic `.part` files with automatic cleanup on abort.
- **Single-Pass Streaming ZIP64 Engine ([lib/zip-stream.js](lib/zip-stream.js)):**
  - Streams entire folder trees on the fly using uncompressed `STORE` mode (`0` CPU compression bottleneck) and streaming IEEE 802.3 CRC-32 with Data Descriptors (`0x0808` flags + UTF-8 filenames).
  - Supports **ZIP64** headers for `4 GB+` archives without creating temporary `.zip` files on disk or buffering in RAM.
- **Pure-JS SVG QR Code Generator ([public/qr.js](public/qr.js)):**
  - Zero-dependency ISO/IEC 18004 QR encoder (GF(256) Reed-Solomon EC Level M, BCH format info, 8-mask penalty scoring) for instant scan-to-connect on phones, iPads, and Macs.
- **Data Integrity & Telemetry:**
  - Streaming **SHA-256** checksum verification (`/api/hash`), Host Disk Free Space monitoring (`fs.statfs`), HTTP `Range` video/audio seeking (`/api/preview`), file/folder move (`/api/move`), and `Ctrl+V` / `Cmd+V` clipboard paste uploads.
- **Real-Time Sync via Server-Sent Events (SSE):** Connected devices, session transfer telemetry, quick text/link clipboard drops, live activity feed, and folder changes synchronize across Mac and Windows browsers automatically.

---

## Architecture Overview

```mermaid
flowchart LR
    Host["Host Laptop (Windows / macOS)\nNode.js HTTP + SSE Server"] <-->|"Local Wi-Fi LAN\n0% Internet Data"| Browser["Client Browser (Mac Safari / Win Chrome)\nChunked Upload + QR + Sparkline UI"]
    Host -->|"Chunked Append & Atomic Rename"| Disk["Shared Folder + Disk Telemetry"]
    Disk -->|"Single-Pass Streaming ZIP64 / Range / SHA-256"| Host
```

---

## Quick Start & Testing

### Windows
1. Double-click `start.bat` (or drag & drop any folder onto `start.bat` to share it directly).
2. Allow **Private networks** if Windows Firewall prompts on first launch.
3. Open the printed LAN URL (or scan the **QR Code**) on your Mac or second Windows laptop.

### macOS / Linux
```bash
bash start.sh
# or specify a custom folder, port, and security PIN:
node server.js --dir ~/Movies --port 8080 --pin 1234
```

### Run Automated Tests
```bash
npm test
```

---

## සිංහලෙන් කෙටි මාර්ගෝපදේශය (Quick Guide in Sinhala)
1. **Windows** ලැප්ටොප් එකේ `start.bat` double-click කරන්න (වෙනත් Folder එකක් share කිරීමට එය `start.bat` මතට drag & drop කරන්න හෝ Host browser එකේ `http://localhost:3000` තුළින් **Shared Folder** path එක වෙනස් කරන්න).
2. අනිත් **Mac** හෝ **Windows** ලැප්ටොප් එක එකම Wi-Fi එකට connect කර, Browser එකේ `http://192.168.x.x:3000` විවෘත කරන්න (හෝ **QR Code** එක scan කරන්න).
3. **Upload Folder** හෝ Drag & Drop මගින් සම්පූර්ණ folders යැවීමටත්, `Ctrl+V` / `Cmd+V` මගින් Screenshots/Text ක්ෂණිකව paste කිරීමටත්, **ZIP** හරහා folders download කිරීමටත් පුළුවන්.
