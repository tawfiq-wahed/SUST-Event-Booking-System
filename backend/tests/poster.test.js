import test from "node:test";
import assert from "node:assert/strict";
import { parsePosterDataUrl, MAX_POSTER_BYTES } from "../src/utils/poster.js";

const dataUrl = (mime, bytes) => `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;

// Small signature-valid image headers are sufficient for the server-side type validation tests.
test("accepts a JPEG poster and creates a database storage key", () => {
  const poster = parsePosterDataUrl(dataUrl("image/jpeg", [0xff, 0xd8, 0xff, 0xd9]));
  assert.equal(poster.mime, "image/jpeg");
  assert.equal(poster.buffer.length, 4);
  assert.match(poster.key, /^[0-9a-f-]{36}$/i);
});

test("accepts PNG, WEBP, and GIF image signatures", () => {
  assert.equal(parsePosterDataUrl(dataUrl("image/png", [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])).mime, "image/png");
  assert.equal(parsePosterDataUrl(dataUrl("image/webp", [...Buffer.from("RIFF"), 0, 0, 0, 0, ...Buffer.from("WEBP")])).mime, "image/webp");
  assert.equal(parsePosterDataUrl(dataUrl("image/gif", Buffer.from("GIF89a"))).mime, "image/gif");
});

test("returns null when no poster was selected", () => {
  assert.equal(parsePosterDataUrl(null), null);
});

test("rejects a MIME type that is not supported", () => {
  assert.throws(() => parsePosterDataUrl(dataUrl("image/svg+xml", "<svg/>")), /valid JPG, PNG, WEBP, or GIF/i);
});

test("rejects a file whose bytes do not match its declared image MIME", () => {
  assert.throws(() => parsePosterDataUrl(dataUrl("image/png", "not a png")), /does not match its file type/i);
});

test("rejects a poster larger than 5 MB", () => {
  const bytes = Buffer.alloc(MAX_POSTER_BYTES + 1);
  bytes.set([0xff, 0xd8, 0xff]);
  assert.throws(() => parsePosterDataUrl(dataUrl("image/jpeg", bytes)), /5 MB or smaller/i);
});
