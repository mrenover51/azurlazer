// Deterministic resizing of the official logo; no artwork is redrawn.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

async function main() {
  const { data, info } = await sharp('public/logo/logoazur.png')
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width, top = info.height, right = 0, bottom = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      // Ignore only near-invisible fringe pixels (alpha <= 4/255).
      if (data[(y * info.width + x) * 4 + 3] > 4) {
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
    }
  }
  const cropped = await sharp('public/logo/logoazur.png')
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .png().toBuffer();
  const resize = (size) => sharp(cropped).resize(size, size, {
    fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 },
    kernel: 'lanczos3',
  });
  for (const [path, size] of [
    ['app/icon.png', 96], ['app/apple-icon.png', 180],
    ['public/icon-192.png', 192], ['public/icon-512.png', 512],
  ]) {
    await resize(size).png().toFile(path);
  }

  // ICO with uncompressed 32-bit DIB entries and legacy transparency masks.
  const sizes = [16, 32, 48];
  const directory = Buffer.alloc(6 + sizes.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(sizes.length, 4);
  const images = [];
  let offset = directory.length;
  for (const [index, size] of sizes.entries()) {
    const rgba = await resize(size).ensureAlpha().raw().toBuffer();
    const stride = Math.ceil(size / 32) * 4;
    const bitmap = Buffer.alloc(40 + size * size * 4 + stride * size);
    bitmap.writeUInt32LE(40, 0);
    bitmap.writeInt32LE(size, 4);
    bitmap.writeInt32LE(size * 2, 8);
    bitmap.writeUInt16LE(1, 12);
    bitmap.writeUInt16LE(32, 14);
    bitmap.writeUInt32LE(size * size * 4 + stride * size, 20);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const source = (y * size + x) * 4;
        const target = 40 + ((size - y - 1) * size + x) * 4;
        bitmap[target] = rgba[source + 2];
        bitmap[target + 1] = rgba[source + 1];
        bitmap[target + 2] = rgba[source];
        bitmap[target + 3] = rgba[source + 3];
        if (rgba[source + 3] === 0) {
          bitmap[40 + size * size * 4 + (size - y - 1) * stride + (x >> 3)] |= 0x80 >> (x % 8);
        }
      }
    }
    const entry = 6 + index * 16;
    directory[entry] = directory[entry + 1] = size;
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(bitmap.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    images.push(bitmap);
    offset += bitmap.length;
  }
  await writeFile('app/favicon.ico', Buffer.concat([directory, ...images]));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
