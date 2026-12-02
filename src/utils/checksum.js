/**
 * Pure, dependency-free SHA-256 + checksum-manifest helpers for ZothOS Website.
 *
 * Runs in browsers (file verification) and in Node (unit tests) with no DOM,
 * no network, and no WebCrypto dependency — the hasher is incremental so
 * multi-gigabyte ISO files can be streamed in slices without loading the
 * whole file into memory.
 */

/**
 * Normalize a pasted hex digest: strip whitespace, colons, and an optional
 * `0x` prefix, lowercase it. Returns the cleaned string, or null when the
 * input is not a plausible even-length hex digest.
 */
export function normalizeHexDigest(value) {
  if (typeof value !== 'string') return null;
  let s = value.trim().toLowerCase().replace(/[\s:]/g, '');
  if (s.startsWith('0x')) s = s.slice(2);
  if (s.length === 0 || s.length % 2 !== 0) return null;
  if (!/^[0-9a-f]+$/.test(s)) return null;
  return s;
}

/**
 * Compare two pasted/computed digests. True only when both normalize to the
 * same non-empty 64-character (SHA-256) hex string. Comparison runs over all
 * characters to avoid short-circuit timing leaks.
 */
export function digestsEqual(a, b) {
  const x = normalizeHexDigest(a);
  const y = normalizeHexDigest(b);
  if (!x || !y || x.length !== 64 || y.length !== 64) return false;
  let diff = 0;
  for (let i = 0; i < 64; i += 1) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

/**
 * Parse `sha256sum`-style manifest text (`<hash>[ *]<filename>` per line)
 * into a Map of filename -> 64-char lowercase digest. Blank lines and `#`
 * comments are ignored; malformed lines are skipped.
 */
export function parseChecksumManifest(text) {
  const out = new Map();
  if (typeof text !== 'string') return out;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const m = line.match(/^([0-9a-fA-F]{64})\s+[ *]?(.+?)\s*$/);
    if (!m) continue;
    out.set(m[2], m[1].toLowerCase());
  }
  return out;
}

/**
 * Look up the expected digest for `filename` in a parsed manifest. Falls
 * back to basename matching so a manifest entry like `isos/foo.iso`
 * matches a locally picked `foo.iso`.
 */
export function findManifestDigest(manifest, filename) {
  if (!(manifest instanceof Map) || typeof filename !== 'string') return null;
  if (manifest.has(filename)) return manifest.get(filename);
  const base = filename.split(/[\\/]/).pop();
  for (const [name, digest] of manifest) {
    if (name === base || name.split(/[\\/]/).pop() === base) return digest;
  }
  return null;
}

// --- Incremental SHA-256 (FIPS 180-4) over bytes --------------------------------

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(x, n) {
  return (x >>> n) | (x << (32 - n));
}

/** Create an incremental SHA-256 hash state. */
export function createSha256() {
  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  let totalBytes = 0;
  const buffer = new Uint8Array(64);
  let buffered = 0;
  const w = new Uint32Array(64);

  function compress(block, offset) {
    for (let i = 0; i < 16; i += 1) {
      w[i] =
        ((block[offset + i * 4] << 24) |
          (block[offset + i * 4 + 1] << 16) |
          (block[offset + i * 4 + 2] << 8) |
          block[offset + i * 4 + 3]) >>>
        0;
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let hh = h7;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + hh) >>> 0;
  }

  return {
    /** Feed the next chunk of bytes. Accepts Uint8Array (or ArrayBuffer view). */
    update(chunk) {
      const bytes = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
      let pos = 0;
      totalBytes += bytes.length;
      while (pos < bytes.length) {
        const take = Math.min(64 - buffered, bytes.length - pos);
        buffer.set(bytes.subarray(pos, pos + take), buffered);
        buffered += take;
        pos += take;
        if (buffered === 64) {
          compress(buffer, 0);
          buffered = 0;
        }
      }
    },
    /** Finalize and return the 64-char lowercase hex digest. */
    digestHex() {
      const bitLenHi = Math.floor(totalBytes / 0x20000000);
      const bitLenLo = (totalBytes << 3) >>> 0;
      const tail = new Uint8Array(64 - buffered + (64 - buffered < 9 ? 64 : 0));
      tail[0] = 0x80;
      const padLen = tail.length - 8;
      const view = new DataView(tail.buffer);
      view.setUint32(padLen, bitLenHi);
      view.setUint32(padLen + 4, bitLenLo);
      let pos = 0;
      if (buffered > 0) {
        const first = new Uint8Array(64);
        first.set(buffer.subarray(0, buffered));
        first.set(tail.subarray(0, 64 - buffered), buffered);
        compress(first, 0);
        pos = 64 - buffered;
      }
      while (pos < tail.length) {
        compress(tail, pos);
        pos += 64;
      }
      return [h0, h1, h2, h3, h4, h5, h6, h7]
        .map((v) => v.toString(16).padStart(8, '0'))
        .join('');
    },
  };
}

/** One-shot SHA-256 of bytes/ASCII string → 64-char hex. */
export function sha256Hex(input) {
  const state = createSha256();
  if (typeof input === 'string') {
    state.update(new TextEncoder().encode(input));
  } else {
    state.update(input);
  }
  return state.digestHex();
}
