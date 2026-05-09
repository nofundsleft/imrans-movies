// Run with: node scripts/generate-icons.mjs
// Generates public/icons/icon-192.png and icon-512.png

import { createCanvas } from 'canvas';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public', 'icons');
mkdirSync(outDir, { recursive: true });

function generateIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const pad = size * 0.08;
  const r = size * 0.18;

  // Background
  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, r);
  ctx.fill();

  // Gold border
  ctx.strokeStyle = '#e8b44b';
  ctx.lineWidth = size * 0.03;
  ctx.beginPath();
  ctx.roundRect(pad / 2, pad / 2, size - pad, size - pad, r * 0.8);
  ctx.stroke();

  // Film reel icon — two circles
  const cx = size / 2;
  const cy = size * 0.42;
  const outerR = size * 0.26;
  const innerR = size * 0.09;
  const holeR = size * 0.055;

  ctx.strokeStyle = '#e8b44b';
  ctx.lineWidth = size * 0.025;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.stroke();

  // 6 small holes around the reel
  ctx.fillStyle = '#e8b44b';
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI * 2) / 6;
    const hx = cx + Math.cos(angle) * outerR * 0.62;
    const hy = cy + Math.sin(angle) * outerR * 0.62;
    ctx.beginPath();
    ctx.arc(hx, hy, holeR, 0, Math.PI * 2);
    ctx.fill();
  }

  // "IM" text below
  ctx.fillStyle = '#e8b44b';
  ctx.font = `bold ${size * 0.14}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText("IM", cx, size * 0.82);

  return canvas.toBuffer('image/png');
}

for (const size of [192, 512]) {
  const buf = generateIcon(size);
  const outPath = join(outDir, `icon-${size}.png`);
  writeFileSync(outPath, buf);
  console.log(`✓ Written ${outPath}`);
}
