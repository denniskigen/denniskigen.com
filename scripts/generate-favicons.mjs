import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.resolve("public");

// Keep in sync with lib/favicon.ts
const BRICOLAGE_D_PATH =
  "M25.70 1.40 Q19.10 1.40 14.15 -2.00 Q9.20 -5.40 6.50 -11.60 Q3.80 -17.80 3.80 -26.30 Q3.80 -34.30 6.20 -40.50 Q8.60 -46.70 13.30 -50.20 Q18.00 -53.70 25.00 -53.70 Q30.10 -53.70 33.60 -51.80 Q37.10 -49.90 39.35 -46.25 Q41.60 -42.60 42.90 -37.50 L45.20 -37.50 Q44.50 -40.70 43.95 -43.75 Q43.40 -46.80 43.10 -49.60 Q42.80 -52.40 42.80 -54.50 L42.80 -71.50 L57.20 -71.50 L57.20 -25.80 L57.20 -0.00 L45.20 -0.00 L45.20 -15.20 L43.20 -15.20 Q42.10 -9.60 39.80 -5.90 Q37.50 -2.20 33.95 -0.40 Q30.40 1.40 25.70 1.40 Z M30.50 -10.40 Q33.80 -10.40 36.10 -11.80 Q38.40 -13.20 39.90 -15.45 Q41.40 -17.70 42.10 -20.35 Q42.80 -23.00 42.80 -25.30 L42.80 -27.20 Q42.80 -29.10 42.25 -31.15 Q41.70 -33.20 40.70 -35.20 Q39.70 -37.20 38.20 -38.75 Q36.70 -40.30 34.70 -41.20 Q32.70 -42.10 30.30 -42.10 Q26.70 -42.10 24.20 -40.10 Q21.70 -38.10 20.30 -34.55 Q18.90 -31.00 18.90 -26.30 Q18.90 -21.50 20.35 -17.90 Q21.80 -14.30 24.40 -12.35 Q27.00 -10.40 30.50 -10.40 Z";

const SQUIRCLE_PATH =
  "M0 32C0 6.5 6.5 0 32 0H68C93.5 0 100 6.5 100 32V68C100 93.5 93.5 100 68 100H32C6.5 100 0 93.5 0 68V32Z";

const APP_INNER_SQUIRCLE_PATH =
  "M3 32.5C3 8.8 8.8 3 32.5 3H67.5C91.2 3 97 8.8 97 32.5V67.5C97 91.2 91.2 97 67.5 97H32.5C8.8 97 3 91.2 3 67.5V32.5Z";

// Static adaptive SVG (used by browsers on SSR/bookmarks & Google Search)
const staticFaviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none"><style>.bg{fill:#121210}.fg{fill:#faf9f6}.dot{fill:#2dd4bf}@media (prefers-color-scheme:dark){.bg{fill:#faf9f6}.fg{fill:#121210}.dot{fill:#115e59}}</style><path d="${SQUIRCLE_PATH}" class="bg"/><path d="${BRICOLAGE_D_PATH}" transform="translate(13.5 79.5) scale(0.84)" class="fg"/><circle cx="75" cy="71.5" r="8.8" class="dot"/></svg>`;

// Optically tuned tab-size SVG (16x16, 32x32, favicon.ico)
const tabRasterSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none"><path d="${SQUIRCLE_PATH}" fill="#121210"/><path d="${BRICOLAGE_D_PATH}" transform="translate(13.5 79.5) scale(0.84)" fill="#faf9f6"/><circle cx="75" cy="71.5" r="8.8" fill="#2dd4bf"/></svg>`;

// Optically tuned high-res app icon (apple-touch-icon, android-chrome, mstile)
const appRasterSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none"><defs><linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.09"/><stop offset="55%" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><path d="${SQUIRCLE_PATH}" fill="#121210"/><path d="${SQUIRCLE_PATH}" fill="url(#sheen)"/><path d="${APP_INNER_SQUIRCLE_PATH}" fill="none" stroke="#faf9f6" stroke-opacity="0.14" stroke-width="1.4"/><path d="${BRICOLAGE_D_PATH}" transform="translate(16.5 76) scale(0.75)" fill="#faf9f6"/><circle cx="73.5" cy="68.5" r="8.2" fill="#2dd4bf"/></svg>`;

// Apple touch icon fills the full square (iOS applies its own superellipse mask)
const appleTouchSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none"><defs><linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.09"/><stop offset="55%" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><rect width="100" height="100" fill="#121210"/><rect width="100" height="100" fill="url(#sheen)"/><path d="${BRICOLAGE_D_PATH}" transform="translate(16.5 76) scale(0.75)" fill="#faf9f6"/><circle cx="73.5" cy="68.5" r="8.2" fill="#2dd4bf"/></svg>`;

// Wide Windows tile (310x150)
const msTileWideSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="310" height="150" viewBox="0 0 310 150" fill="none"><rect width="310" height="150" fill="#121210"/><g transform="translate(105 25)"><path d="${BRICOLAGE_D_PATH}" transform="translate(16.5 76) scale(0.75)" fill="#faf9f6"/><circle cx="73.5" cy="68.5" r="8.2" fill="#2dd4bf"/></g></svg>`;

// Encode multiple PNG buffers into a single valid multi-resolution .ico file
function createIco(pngBuffersWithSizes) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(pngBuffersWithSizes.length, 4);

  let offset = 6 + pngBuffersWithSizes.length * 16;
  const entries = pngBuffersWithSizes.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // Color palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([
    header,
    ...entries,
    ...pngBuffersWithSizes.map((item) => item.data),
  ]);
}

async function renderPng(svg, width, height = width) {
  return sharp(Buffer.from(svg), { density: Math.max(300, width * 4) })
    .resize(width, height)
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function main() {
  fs.writeFileSync(path.join(PUBLIC_DIR, "favicon.svg"), staticFaviconSvg);

  const [png16, png32, png48] = await Promise.all([
    renderPng(tabRasterSvg, 16),
    renderPng(tabRasterSvg, 32),
    renderPng(tabRasterSvg, 48),
  ]);

  fs.writeFileSync(path.join(PUBLIC_DIR, "favicon-16x16.png"), png16);
  fs.writeFileSync(path.join(PUBLIC_DIR, "favicon-32x32.png"), png32);
  fs.writeFileSync(
    path.join(PUBLIC_DIR, "favicon.ico"),
    createIco([
      { size: 16, data: png16 },
      { size: 32, data: png32 },
      { size: 48, data: png48 },
    ]),
  );

  const targets = [
    ["apple-touch-icon.png", appleTouchSvg, 180, 180],
    ["android-chrome-192x192.png", appRasterSvg, 192, 192],
    ["android-chrome-512x512.png", appRasterSvg, 512, 512],
    ["mstile-70x70.png", appleTouchSvg, 70, 70],
    ["mstile-144x144.png", appleTouchSvg, 144, 144],
    ["mstile-150x150.png", appleTouchSvg, 150, 150],
    ["mstile-310x310.png", appleTouchSvg, 310, 310],
    ["mstile-310x150.png", msTileWideSvg, 310, 150],
  ];

  for (const [filename, svg, width, height] of targets) {
    const buf = await renderPng(svg, width, height);
    fs.writeFileSync(path.join(PUBLIC_DIR, filename), buf);
  }

  console.log("Generated favicon.svg, favicon.ico (16/32/48), and all PNG targets.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
