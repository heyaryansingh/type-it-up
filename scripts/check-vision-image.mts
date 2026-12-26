/**
 * Self-check: the vision gate goes by file bytes, not the declared type.
 * Run with: node --experimental-strip-types scripts/check-vision-image.mts
 */
import assert from 'node:assert';
import { checkVisionImage, MAX_VISION_IMAGE_SIZE } from '../lib/file-validation.ts';

const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const status = (b: Buffer) => (checkVisionImage(b) as { status?: number }).status;

assert.deepEqual(checkVisionImage(png), { mimeType: 'image/png' });
assert.equal(status(Buffer.alloc(0)), 400);
assert.equal(status(Buffer.from('%PDF-1.7')), 415);
assert.equal(status(Buffer.from('<svg onload=alert(1)>')), 415);
assert.equal(status(Buffer.concat([png, Buffer.alloc(MAX_VISION_IMAGE_SIZE)])), 413);
console.log('ok');
