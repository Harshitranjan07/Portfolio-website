#!/usr/bin/env node
/**
 * Phase 3 Avatar Face Preparation & Replacement Script
 *
 * 1. Strips all EXIF/GPS/XMP/ICC metadata from the uploaded portrait photo.
 * 2. Crops to the subject's head/face with proper aspect ratio & saves optimized WebP + AVIF.
 * 3. Applies scene-matched warm paper lighting & subtle graphic-novel ink stylization.
 * 4. Composites seamlessly into the static head UV region across:
 *    - public/textures/corridor/avatar_anim/1..9.webp (1024x1024 RGBA)
 *    - public/textures/entrance/avatar_window.webp (1024x1024 RGBA)
 *    - public/textures/about/awatarnachmurce.webp (1781x890 RGBA, tilted -20 deg)
 *
 * Usage:
 *   node scripts/prepare_avatar_face.mjs --source <path-to-jpg> [--preview-dir <dir>]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const DEFAULT_SOURCE =
  '/Users/harshitranjan/.gemini/antigravity/brain/e6b6f86e-8bcd-421c-a431-3ae90574f088/.user_uploaded/media_1796136573059_d7ea2fad.jpg';

function parseArgs() {
  const args = process.argv.slice(2);
  let source = DEFAULT_SOURCE;
  let previewDir = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--source' && args[i + 1]) source = args[++i];
    if (args[i] === '--preview-dir' && args[i + 1]) previewDir = args[++i];
  }
  return { source, previewDir };
}

/**
 * Applies soft-edged oval feathering + subtle sketch/ink contour stylization
 * and warm-paper tonal matching directly on raw RGBA pixel data so the portrait
 * blends naturally with the monochrome hand-drawn 3D scene.
 */
async function prepareStylizedPortrait(sourcePath, outWebp, outAvif, targetWidth = 256, targetHeight = 280) {
  // Crop full head cleanly including top of hair, glasses, mouth, and full chin (removing cafe wall)
  const cropped = sharp(sourcePath)
    .rotate()
    .extract({ left: 304, top: 152, width: 416, height: 530 })
    .resize(targetWidth, targetHeight, { fit: 'cover' });

  // Strip ALL metadata (EXIF, GPS, IPTC, ICC) by re-encoding clean pixels without withMetadata()
  const { data: rawRgb, info } = await cropped
    .removeAlpha()
    .modulate({ brightness: 1.07, saturation: 0.42 })
    .linear(1.16, -12)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;

  // Build luminance & Sobel edge sketch overlay + warm-paper lighting tint + oval head mask
  const lum = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = rawRgb[i * 3];
    const g = rawRgb[i * 3 + 1];
    const b = rawRgb[i * 3 + 2];
    lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
  }

  const rgba = Buffer.alloc(w * h * 4);
  const cx = w * 0.49;
  const cy = h * 0.50;
  const rx = w * 0.425;
  const ry = h * 0.465;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const d2 = dx * dx + dy * dy;

      // Smooth vignette oval feather + thin dark sketch outline around outer perimeter
      let alpha = 255;
      if (d2 >= 1.0) {
        alpha = 0;
      } else if (d2 > 0.80) {
        const t = (1.0 - d2) / 0.20;
        alpha = Math.round(255 * Math.pow(t, 0.8));
      }

      // Compute local Sobel gradient magnitude for subtle ink-line emphasis
      let edge = 0;
      if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
        const gx =
          -lum[(y - 1) * w + (x - 1)] + lum[(y - 1) * w + (x + 1)] +
          -2 * lum[y * w + (x - 1)] + 2 * lum[y * w + (x + 1)] +
          -lum[(y + 1) * w + (x - 1)] + lum[(y + 1) * w + (x + 1)];
        const gy =
          -lum[(y - 1) * w + (x - 1)] - 2 * lum[(y - 1) * w + x] - lum[(y - 1) * w + (x + 1)] +
          lum[(y + 1) * w + (x - 1)] + 2 * lum[(y + 1) * w + x] + lum[(y + 1) * w + (x + 1)];
        edge = Math.min(1, Math.hypot(gx, gy) / 210);
      }

      // Warm scene tint blending: slightly desaturated portrait + paper lift + subtle ink edge + hand-drawn outer ring
      let r = rawRgb[idx * 3] * 0.98 + 8;
      let g = rawRgb[idx * 3 + 1] * 0.96 + 7;
      let b = rawRgb[idx * 3 + 2] * 0.92 + 5;

      // Ink detail attenuation along strong facial edges (glasses frames, eyes, hair contour)
      const inkWeight = edge * 0.36;
      r = r * (1 - inkWeight) + 28 * inkWeight;
      g = g * (1 - inkWeight) + 28 * inkWeight;
      b = b * (1 - inkWeight) + 28 * inkWeight;

      // Subtle hand-drawn dark sketch ring right along oval boundary (d2 in 0.86..0.95)
      if (d2 > 0.86 && d2 < 0.95) {
        const rim = Math.sin(((d2 - 0.86) / 0.09) * Math.PI);
        const rimDark = rim * 0.72;
        r = r * (1 - rimDark) + 32 * rimDark;
        g = g * (1 - rimDark) + 32 * rimDark;
        b = b * (1 - rimDark) + 32 * rimDark;
      }

      rgba[idx * 4] = Math.max(0, Math.min(255, Math.round(r)));
      rgba[idx * 4 + 1] = Math.max(0, Math.min(255, Math.round(g)));
      rgba[idx * 4 + 2] = Math.max(0, Math.min(255, Math.round(b)));
      rgba[idx * 4 + 3] = alpha;
    }
  }

  const facePngBuffer = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toBuffer();

  fs.mkdirSync(path.dirname(outWebp), { recursive: true });
  await sharp(facePngBuffer).webp({ quality: 90, alphaQuality: 95 }).toFile(outWebp);
  await sharp(facePngBuffer).avif({ quality: 75 }).toFile(outAvif);

  return facePngBuffer;
}

/**
 * Erases original cartoon head pixels inside a bounding oval on a sprite frame and
 * composites the stylized head cleanly preserving neck connection and torso outlines.
 */
async function swapHeadOnSprite(srcFile, dstFile, faceBuffer, opts) {
  const { eraseRect, pasteW, pasteH, pasteLeft, pasteTop, rotateDeg = 0, removeAlpha = false } = opts;

  const { data: baseData, info } = await sharp(srcFile)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const bw = info.width;
  const bh = info.height;

  // Clear old cartoon head & hair above neck line while keeping protected rects (neck, arm, cloud contours) intact
  const { cx, cy, rx, ry, maxClearY, minClearX = 0, maxClearX = bw, keepZones = [] } = eraseRect;
  for (let y = 0; y < Math.min(bh, maxClearY); y++) {
    for (let x = minClearX; x < Math.min(bw, maxClearX); x++) {
      const inKeepZone = keepZones.some((z) => x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1);
      if (inKeepZone) continue;
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1.0) {
        const idx = (y * bw + x) * 4;
        baseData[idx + 3] = 0;
      }
    }
  }

  let preparedFace = sharp(faceBuffer).resize(pasteW, pasteH, { fit: 'fill' });
  if (rotateDeg !== 0) {
    preparedFace = preparedFace.rotate(rotateDeg, { background: { r: 0, g: 0, b: 0, alpha: 0 } });
  }
  const faceOverlay = await preparedFace.png().toBuffer();

  // Extract rotated overlay dimensions so composite stays inside bounds cleanly
  const ovMeta = await sharp(faceOverlay).metadata();
  const compLeft = Math.max(0, Math.round(pasteLeft - (ovMeta.width - pasteW) / 2));
  const compTop = Math.max(0, Math.round(pasteTop - (ovMeta.height - pasteH) / 2));

  let out = sharp(baseData, { raw: { width: bw, height: bh, channels: 4 } }).composite([
    { input: faceOverlay, left: compLeft, top: compTop, blend: 'over' },
  ]);

  if (removeAlpha) out = out.removeAlpha();
  fs.mkdirSync(path.dirname(dstFile), { recursive: true });
  await out.webp({ quality: 88, alphaQuality: 92 }).toFile(dstFile);
}

async function main() {
  const { source, previewDir } = parseArgs();
  if (!fs.existsSync(source)) {
    throw new Error(`Source photo not found: ${source}`);
  }

  const outBase = previewDir ? path.resolve(previewDir) : path.join(ROOT, 'public');
  const outFaceWebp = path.join(outBase, 'textures/corridor/harshit_face.webp');
  const outFaceAvif = path.join(outBase, 'textures/corridor/harshit_face.avif');

  const faceBuf = await prepareStylizedPortrait(source, outFaceWebp, outFaceAvif, 256, 280);

  // Verify EXIF & metadata removal
  const webpMeta = await sharp(outFaceWebp).metadata();
  console.log('Optimized WebP:', outFaceWebp, `${webpMeta.width}x${webpMeta.height}`, 'exif:', webpMeta.exif ?? 'NONE');

  // 1. Corridor waving avatar frames (1..9.webp, 1024x1024 RGBA)
  // Head sits statically at x=411..598, y=0..215, neck meets collar around y=205..235
  for (let frame = 1; frame <= 9; frame++) {
    const srcFrame = path.join(ROOT, `public/textures/corridor/avatar_anim/${frame}.webp`);
    const dstFrame = path.join(outBase, `textures/corridor/avatar_anim/${frame}.webp`);
    await swapHeadOnSprite(srcFrame, dstFrame, faceBuf, {
      eraseRect: { cx: 505, cy: 105, rx: 112, ry: 115, maxClearY: 204 },
      pasteW: 208,
      pasteH: 232,
      pasteLeft: 401,
      pasteTop: -10,
    });
  }

  // 2. Entrance peeking window avatar (1024x1024 RGBA)
  // Remove full cartoon hair + face while keeping neck (x=702..762, y>=488) & raised arm (x>=798)
  await swapHeadOnSprite(
    path.join(ROOT, 'public/textures/entrance/avatar_window.webp'),
    path.join(outBase, 'textures/entrance/avatar_window.webp'),
    faceBuf,
    {
      eraseRect: {
        cx: 678,
        cy: 368,
        rx: 168,
        ry: 164,
        maxClearY: 512,
        minClearX: 520,
        maxClearX: 808,
        keepZones: [{ x0: 702, y0: 488, x1: 762, y1: 540 }],
      },
      pasteW: 266,
      pasteH: 294,
      pasteLeft: 562,
      pasteTop: 234,
      rotateDeg: 10,
    }
  );

  // 3. About cloud avatar (1781x890 RGBA, head tilted counter-clockwise inside cloud)
  // Remove outer arched hair halo while preserving left cloud hump (x<=296 & y>=175)
  await swapHeadOnSprite(
    path.join(ROOT, 'public/textures/about/awatarnachmurce.webp'),
    path.join(outBase, 'textures/about/awatarnachmurce.webp'),
    faceBuf,
    {
      eraseRect: {
        cx: 438,
        cy: 118,
        rx: 175,
        ry: 150,
        maxClearY: 256,
        minClearX: 266,
        maxClearX: 604,
        keepZones: [{ x0: 260, y0: 175, x1: 325, y1: 265 }],
      },
      pasteW: 286,
      pasteH: 316,
      pasteLeft: 312,
      pasteTop: -6,
      rotateDeg: -24,
    }
  );

  console.log('Done! Generated face-swapped character assets into:', outBase);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
