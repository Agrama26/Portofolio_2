import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const WIDTH = 1200;
const HEIGHT = 630;
const LIME = "#CCFF00";
const CYAN = "#00E5FF";
const PAPER = "#F3F4F6";
const OBSIDIAN = "#0D0E12";

const DISPLAY = "'Syne', 'Archivo Black', 'Arial Black', Impact, sans-serif";
const MONO = "'JetBrains Mono', 'Courier New', monospace";

/** Bracket sudut viewfinder. */
function corner(x, y, dx, dy) {
  return `<path d="M${x} ${y + dy * 56}V${y}H${x + dx * 56}" stroke="${LIME}" stroke-width="4" fill="none"/>`;
}

const gridLines = [];
for (let x = 80; x < WIDTH; x += 80) {
  gridLines.push(
    `<line x1="${x}" y1="0" x2="${x}" y2="${HEIGHT}" stroke="#FFFFFF" stroke-opacity="0.05"/>`,
  );
}
for (let y = 80; y < HEIGHT; y += 80) {
  gridLines.push(
    `<line x1="0" y1="${y}" x2="${WIDTH}" y2="${y}" stroke="#FFFFFF" stroke-opacity="0.05"/>`,
  );
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <radialGradient id="glow" cx="78%" cy="70%" r="55%">
      <stop offset="0%" stop-color="${LIME}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${LIME}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="${OBSIDIAN}"/>
  ${gridLines.join("\n  ")}
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>

  ${corner(48, 48, 1, 1)}
  ${corner(WIDTH - 48, 48, -1, 1)}
  ${corner(WIDTH - 48, HEIGHT - 48, -1, -1)}
  ${corner(48, HEIGHT - 48, 1, -1)}

  <text x="96" y="110" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${LIME}">[00 // PORTFOLIO]</text>
  <text x="${WIDTH - 96}" y="110" text-anchor="end" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${CYAN}">ACEH, ID // 5.18N 97.14E</text>

  <text x="96" y="300" font-family="${DISPLAY}" font-weight="800" font-size="128" letter-spacing="-5" fill="${PAPER}">AGUNG</text>
  <text x="96" y="420" font-family="${DISPLAY}" font-weight="800" font-size="128" letter-spacing="-5" fill="none" stroke="${LIME}" stroke-width="2">RAMADHAN</text>

  <text x="96" y="505" font-family="${MONO}" font-size="24" letter-spacing="4" fill="${PAPER}">FULL-STACK &amp; AI DEVELOPER</text>
  <text x="96" y="545" font-family="${MONO}" font-size="18" letter-spacing="3" fill="#9CA3AF">REACT  //  PYTORCH  //  RESNET-50  //  FASTAPI</text>

  <rect x="${WIDTH - 96 - 168}" y="${HEIGHT - 128}" width="168" height="40" fill="${LIME}"/>
  <text x="${WIDTH - 96 - 84}" y="${HEIGHT - 101}" text-anchor="middle" font-family="${MONO}" font-size="18" font-weight="700" letter-spacing="3" fill="${OBSIDIAN}">SCROLL ↓</text>
</svg>`;

await mkdir("public", { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og-image.png");

console.log("OK  public/og-image.png (1200x630)");