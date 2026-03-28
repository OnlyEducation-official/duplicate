// utils/blurhash-to-base64.ts

import { decodeBlurHash } from "fast-blurhash";

const WIDTH = 32;
const HEIGHT = 32;
const NO_FILTER = String.fromCharCode(0);
const SIGNATURE = String.fromCharCode(137, 80, 78, 71, 13, 10, 26, 10);
const DEFLATE_METHOD = String.fromCharCode(0x78, 0x01);

const blurHashCache = new Map<string, string>();

const CRC_TABLE: number[] = (() => {
  const table: number[] = [];

  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c;
  }

  return table;
})();

export function blurHashToDataURL(hash?: string): string | undefined {
  if (!hash) return undefined;

  const cached = blurHashCache.get(hash);
  if (cached) return cached;

  const pixels = decodeBlurHash(hash, WIDTH, HEIGHT);
  const dataURL = pixelsToDataURL(pixels, WIDTH, HEIGHT);

  blurHashCache.set(hash, dataURL);
  return dataURL;
}

function pixelsToDataURL(
  pixels: Uint8ClampedArray,
  width: number,
  height: number
): string {
  const pngBytes = generatePngBytes(width, height, pixels);
  return `data:image/png;base64,${toBase64(pngBytes)}`;
}

function toBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }

  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function generatePngBytes(
  width: number,
  height: number,
  rgba: Uint8ClampedArray
): Uint8Array {
  const ihdr = createIHDR(width, height);
  const idat = createIDAT(width, height, rgba);
  const iend = createChunk("IEND", new Uint8Array(0));

  return concatUint8Arrays([
    stringToBytes(SIGNATURE),
    ihdr,
    idat,
    iend,
  ]);
}

function createIHDR(width: number, height: number): Uint8Array {
  const data = new Uint8Array(13);

  writeUint32(data, 0, width);
  writeUint32(data, 4, height);
  data[8] = 8; // bit depth
  data[9] = 6; // RGBA
  data[10] = 0; // compression
  data[11] = 0; // filter
  data[12] = 0; // interlace

  return createChunk("IHDR", data);
}

function createIDAT(
  width: number,
  height: number,
  rgba: Uint8ClampedArray
): Uint8Array {
  const scanlines = new Uint8Array(height * (1 + width * 4));

  for (let y = 0; y < height; y += 1) {
    const rowStart = y * (1 + width * 4);
    scanlines[rowStart] = 0;

    const srcStart = y * width * 4;
    scanlines.set(rgba.subarray(srcStart, srcStart + width * 4), rowStart + 1);
  }

  const zlibData = concatUint8Arrays([
    stringToBytes(DEFLATE_METHOD),
    inflateStore(scanlines),
    uint32ToBytes(adler32(scanlines)),
  ]);

  return createChunk("IDAT", zlibData);
}

function createChunk(type: string, data: Uint8Array): Uint8Array {
  const typeBytes = stringToBytes(type);
  const lengthBytes = uint32ToBytes(data.length);
  const crcInput = concatUint8Arrays([typeBytes, data]);
  const crcBytes = uint32ToBytes(crc32(crcInput));

  return concatUint8Arrays([lengthBytes, typeBytes, data, crcBytes]);
}

function inflateStore(data: Uint8Array): Uint8Array {
  const maxStoreLength = 65535;
  const chunks: Uint8Array[] = [];

  for (let i = 0; i < data.length; i += maxStoreLength) {
    const remaining = data.length - i;
    const blockLength = Math.min(remaining, maxStoreLength);
    const isFinalBlock = i + blockLength >= data.length ? 1 : 0;

    const header = new Uint8Array(5);
    header[0] = isFinalBlock;
    header[1] = blockLength & 0xff;
    header[2] = (blockLength >> 8) & 0xff;

    const nlen = (~blockLength) & 0xffff;
    header[3] = nlen & 0xff;
    header[4] = (nlen >> 8) & 0xff;

    chunks.push(header, data.subarray(i, i + blockLength));
  }

  return concatUint8Arrays(chunks);
}

function adler32(data: Uint8Array): number {
  const MOD_ADLER = 65521;
  let a = 1;
  let b = 0;

  for (let i = 0; i < data.length; i += 1) {
    a = (a + data[i]) % MOD_ADLER;
    b = (b + a) % MOD_ADLER;
  }

  return (((b << 16) | a) >>> 0);
}

function crc32(data: Uint8Array): number {
  let c = 0xffffffff;

  for (let i = 0; i < data.length; i += 1) {
    c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  }

  return (c ^ 0xffffffff) >>> 0;
}

function stringToBytes(value: string): Uint8Array {
  const bytes = new Uint8Array(value.length);

  for (let i = 0; i < value.length; i += 1) {
    bytes[i] = value.charCodeAt(i);
  }

  return bytes;
}

function uint32ToBytes(value: number): Uint8Array {
  const bytes = new Uint8Array(4);
  writeUint32(bytes, 0, value);
  return bytes;
}

function writeUint32(target: Uint8Array, offset: number, value: number): void {
  target[offset] = (value >>> 24) & 0xff;
  target[offset + 1] = (value >>> 16) & 0xff;
  target[offset + 2] = (value >>> 8) & 0xff;
  target[offset + 3] = value & 0xff;
}

function concatUint8Arrays(arrays: Uint8Array[]): Uint8Array {
  const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const result = new Uint8Array(totalLength);

  let offset = 0;
  for (const arr of arrays) {
    result.set(arr, offset);
    offset += arr.length;
  }

  return result;
}