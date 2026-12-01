import crypto from "node:crypto";

const MAX_POSTER_BYTES = 5 * 1024 * 1024;
const MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

const badRequest = (message) => Object.assign(new Error(message), { status: 400 });

const matchesImageSignature = (mime, buffer) => {
  if (mime === "image/jpeg") {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mime === "image/png") {
    return buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  }
  if (mime === "image/gif") {
    const signature = buffer.subarray(0, 6).toString("ascii");
    return signature === "GIF87a" || signature === "GIF89a";
  }
  if (mime === "image/webp") {
    return buffer.length >= 12
      && buffer.subarray(0, 4).toString("ascii") === "RIFF"
      && buffer.subarray(8, 12).toString("ascii") === "WEBP";
  }
  return false;
};

/**
 * Decode and validate a browser FileReader data URL before storing it in MySQL.
 * Returns null when the user did not choose a poster.
 */
export const parsePosterDataUrl = (dataUrl) => {
  if (dataUrl == null || dataUrl === "") return null;
  if (typeof dataUrl !== "string") throw badRequest("The poster upload is invalid.");

  const match = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/.exec(dataUrl);
  if (!match || !MIME_TYPES.has(match[1])) {
    throw badRequest("Upload a valid JPG, PNG, WEBP, or GIF poster.");
  }

  const [, mime, base64] = match;
  if (base64.length % 4 !== 0) throw badRequest("The poster file is not valid base64 data.");

  const buffer = Buffer.from(base64, "base64");
  if (!buffer.length) throw badRequest("The selected poster is empty.");
  if (buffer.length > MAX_POSTER_BYTES) throw badRequest("Poster must be 5 MB or smaller.");
  if (buffer.toString("base64") !== base64) throw badRequest("The poster file is not valid base64 data.");
  if (!matchesImageSignature(mime, buffer)) {
    throw badRequest("The image content does not match its file type. Please choose a valid image.");
  }

  return { key: crypto.randomUUID(), mime, buffer };
};

export { MAX_POSTER_BYTES };
