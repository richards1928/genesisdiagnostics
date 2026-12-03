import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ASSETS_DIR = path.resolve('public/assets');

const HERO_FILES = new Set([
  'genesis-hero-new.jpg',
  'genesis-about-hero.png',
  'genesis-services-hero.png',
  'genesis-advanced-diagnostics-hero.png',
]);

// Logos kept as PNG, resized to 2x their displayed size
const LOGO_CONFIG = {
  'genesis-logo.png': { height: 120 },        // displayed at h-[48px] md:h-[60px]
  'genesis-logo-white.png': { width: 480 },   // displayed at w-[200px] md:w-[240px]
  'progenics-logo.png': { width: 512 },       // displayed at w-48 sm:w-56 md:w-64 (256px)
};

async function run() {
  const entries = await fs.readdir(ASSETS_DIR);
  const results = [];

  for (const filename of entries) {
    const ext = path.extname(filename).toLowerCase();
    if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;

    const inputPath = path.join(ASSETS_DIR, filename);
    const inputStat = await fs.stat(inputPath);
    const inputBuffer = await fs.readFile(inputPath);

    if (filename in LOGO_CONFIG) {
      const resizeOpts = { ...LOGO_CONFIG[filename], withoutEnlargement: true };
      const outBuffer = await sharp(inputBuffer)
        .resize(resizeOpts)
        .png({ compressionLevel: 9, adaptiveFiltering: true })
        .toBuffer();

      await fs.writeFile(inputPath, outBuffer);
      const meta = await sharp(outBuffer).metadata();
      results.push({
        file: filename,
        width: meta.width,
        height: meta.height,
        before: inputStat.size,
        after: outBuffer.length,
      });
      continue;
    }

    const maxWidth = HERO_FILES.has(filename) ? 1920 : 900;
    const baseName = path.basename(filename, ext);
    const outputName = `${baseName}.webp`;
    const outputPath = path.join(ASSETS_DIR, outputName);

    const outBuffer = await sharp(inputBuffer)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer();

    await fs.writeFile(outputPath, outBuffer);
    await fs.unlink(inputPath);

    const meta = await sharp(outBuffer).metadata();
    results.push({
      file: outputName,
      width: meta.width,
      height: meta.height,
      before: inputStat.size,
      after: outBuffer.length,
    });
  }

  for (const r of results) {
    console.log(`${r.file} | ${r.width}x${r.height} | ${r.before} -> ${r.after}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
