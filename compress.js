const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SRC = path.join(__dirname, 'portfolio website -20260805T192855Z-1-001', 'portfolio website');
const OUT = path.join(__dirname, 'web');
const MAX_WIDTH = 1600;
const QUALITY = 80;
const VALID_EXT = ['.jpg', '.jpeg', '.png'];

function walkDir(dir) {
  let results = [];
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) results = results.concat(walkDir(full));
    else results.push(full);
  }
  return results;
}

async function compress() {
  const files = walkDir(SRC).filter(f => VALID_EXT.includes(path.extname(f).toLowerCase()));
  console.log(`Found ${files.length} image files to compress...`);
  let done = 0;
  for (const srcFile of files) {
    const rel = path.relative(SRC, srcFile);
    const outDir = path.join(OUT, path.dirname(rel));
    const baseName = path.basename(rel, path.extname(rel)) + '.jpg';
    const outFile = path.join(outDir, baseName);
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    try {
      await sharp(srcFile)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: QUALITY, progressive: true })
        .toFile(outFile);
      done++;
      process.stdout.write(`\r[${done}/${files.length}] ${rel.substring(0, 60)}`);
    } catch (e) {
      console.error(`\nFailed: ${rel} — ${e.message}`);
    }
  }
  console.log(`\n✓ Done! Compressed images saved to: ${OUT}`);

  // Print size summary
  const total = walkDir(OUT)
    .filter(f => f.endsWith('.jpg'))
    .reduce((sum, f) => sum + fs.statSync(f).size, 0);
  console.log(`Total compressed size: ${(total / 1024 / 1024).toFixed(1)} MB`);
}

compress().catch(console.error);
