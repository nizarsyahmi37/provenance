// Minimal WASM custom-section reader and SEP-46 `contractmetav0` decoder/encoder.
// The meta section is a stream of XDR `SCMetaEntry` values:
//   union SCMetaEntry switch (SCMetaKind kind) { case SC_META_V0: SCMetaV0 v0; }
//   struct SCMetaV0 { string key<>; string val<>; }

import { createHash } from 'node:crypto';

export interface MetaEntry {
  key: string;
  val: string;
}

export const META_SECTION = 'contractmetav0';
const SC_META_V0 = 0;
const MAGIC = [0x00, 0x61, 0x73, 0x6d];

export function sha256Hex(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function readLeb128(buf: Uint8Array, offset: number): [number, number] {
  let result = 0;
  let shift = 0;
  let o = offset;
  for (;;) {
    if (o >= buf.length) throw new Error('truncated LEB128');
    const byte = buf[o++];
    result += (byte & 0x7f) * 2 ** shift;
    if ((byte & 0x80) === 0) break;
    shift += 7;
    if (shift > 35) throw new Error('LEB128 too long');
  }
  return [result, o];
}

function writeLeb128(n: number): number[] {
  const out: number[] = [];
  do {
    let byte = n & 0x7f;
    n = Math.floor(n / 128);
    if (n > 0) byte |= 0x80;
    out.push(byte);
  } while (n > 0);
  return out;
}

/** Return the payloads of every custom section called `name`, in file order. */
export function customSections(wasm: Uint8Array, name: string): Uint8Array[] {
  if (wasm.length < 8 || MAGIC.some((b, i) => wasm[i] !== b)) {
    throw new Error('not a WASM module');
  }
  const out: Uint8Array[] = [];
  const dec = new TextDecoder();
  let o = 8;
  while (o < wasm.length) {
    const id = wasm[o++];
    const [size, start] = readLeb128(wasm, o);
    const end = start + size;
    if (end > wasm.length) throw new Error('truncated section');
    if (id === 0) {
      const [nameLen, nameStart] = readLeb128(wasm, start);
      const sectionName = dec.decode(wasm.subarray(nameStart, nameStart + nameLen));
      if (sectionName === name) out.push(wasm.subarray(nameStart + nameLen, end));
    }
    o = end;
  }
  return out;
}

export function decodeMetaStream(bytes: Uint8Array): MetaEntry[] {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const dec = new TextDecoder();
  const out: MetaEntry[] = [];
  let o = 0;
  const str = (): string => {
    const len = dv.getUint32(o);
    o += 4;
    if (o + len > bytes.length) throw new Error('truncated XDR string');
    const s = dec.decode(bytes.subarray(o, o + len));
    o += len + ((4 - (len % 4)) % 4);
    return s;
  };
  while (o < bytes.length) {
    const kind = dv.getInt32(o);
    o += 4;
    if (kind !== SC_META_V0) throw new Error(`unknown SCMetaKind ${kind}`);
    const key = str();
    const val = str();
    out.push({ key, val });
  }
  return out;
}

export function encodeMetaStream(entries: MetaEntry[]): Uint8Array {
  const enc = new TextEncoder();
  const parts: number[] = [];
  const u32 = (n: number) => parts.push((n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff);
  const str = (s: string) => {
    const b = enc.encode(s);
    u32(b.length);
    parts.push(...b);
    for (let i = 0; i < (4 - (b.length % 4)) % 4; i++) parts.push(0);
  };
  for (const e of entries) {
    u32(SC_META_V0);
    str(e.key);
    str(e.val);
  }
  return Uint8Array.from(parts);
}

/** All `contractmetav0` entries, in order, across every such section. */
export function readContractMeta(wasm: Uint8Array): MetaEntry[] {
  return customSections(wasm, META_SECTION).flatMap(decodeMetaStream);
}

/** Build a minimal WASM module containing only a `contractmetav0` section (for tests). */
export function wasmWithMeta(entries: MetaEntry[]): Uint8Array {
  const name = new TextEncoder().encode(META_SECTION);
  const payload = [...writeLeb128(name.length), ...name, ...encodeMetaStream(entries)];
  return Uint8Array.from([...MAGIC, 0x01, 0, 0, 0, 0x00, ...writeLeb128(payload.length), ...payload]);
}
