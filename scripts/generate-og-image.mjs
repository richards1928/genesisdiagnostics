import path from 'node:path';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;

async function run() {
  // Trim the white top/bottom letterbox bars from the 1024x1024 hero asset,
  // then scale cleanly to 1200x630 keeping the technician on the right.
  const heroBg = await sharp(path.resolve('public/assets/genesis-hero-new.webp'))
    .trim({ threshold: 25 })
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'right' })
    .toBuffer();

  // Resize white logo for dark navy left panel
  const logo = await sharp(path.resolve('public/assets/genesis-logo-white.png'))
    .resize({ width: 390, withoutEnlargement: true })
    .toBuffer();

  const logoMeta = await sharp(logo).metadata();

  // Left-to-right navy gradient + clean typography overlay
  const overlaySvg = `
    <svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="navyFade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0B2239" stop-opacity="0.97" />
          <stop offset="48%" stop-color="#141C44" stop-opacity="0.90" />
          <stop offset="72%" stop-color="#141C44" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#0B2239" stop-opacity="0.15" />
        </linearGradient>
      </defs>

      <!-- Navy gradient overlay -->
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#navyFade)" />

      <!-- Brand top accent line -->
      <rect x="0" y="0" width="${WIDTH}" height="8" fill="#D20F11" />

      <!-- Subtle red divider below logo -->
      <rect x="76" y="${96 + (logoMeta.height ?? 130) + 28}" width="72" height="5" rx="2.5" fill="#D20F11" />

      <!-- Headline & location -->
      <text x="76" y="${96 + (logoMeta.height ?? 130) + 92}" fill="#FFFFFF" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="38" font-weight="800" letter-spacing="-0.4">
        Diagnostic &amp; Genetic Testing
      </text>
      <text x="76" y="${96 + (logoMeta.height ?? 130) + 144}" fill="#E2E8F0" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="28" font-weight="600">
        · Gokul Plots, Hyderabad
      </text>

      <!-- Rating & hours pill -->
      <rect x="76" y="${HEIGHT - 120}" width="568" height="54" rx="27" fill="#FFFFFF" fill-opacity="0.12" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.5" />
      <circle cx="106" cy="${HEIGHT - 93}" r="6" fill="#F01518" />
      <text x="124" y="${HEIGHT - 85}" fill="#FFFFFF" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="21" font-weight="600">
        5.0 ★ (27 Google Reviews)  ·  Open 7:30 AM – 9 PM
      </text>
    </svg>
  `;

  await sharp(heroBg)
    .composite([
      { input: Buffer.from(overlaySvg), top: 0, left: 0 },
      { input: logo, top: 96, left: 72 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.resolve('public/og-image.jpg'));

  const outMeta = await sharp(path.resolve('public/og-image.jpg')).metadata();
  console.log(`OG_IMAGE_GENERATED: ${outMeta.width}x${outMeta.height} (${outMeta.size} bytes)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
