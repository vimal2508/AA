#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('Usage: node tools/numberFiles.js <file1> [file2] ...');
  process.exit(1);
}

const outDir = path.join(__dirname, 'numbered');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

args.forEach((p) => {
  const fp = path.resolve(p);
  try {
    const content = fs.readFileSync(fp, 'utf8');
    const lines = content.split(/\r?\n/);
    const outName = path.basename(p) + '.numbered.txt';
    const outPath = path.join(outDir, outName);
    const numbered = lines.map((line, idx) => {
      const num = String(idx + 1).padStart(4, ' ');
      return `${num} | ${line}`;
    }).join('\n');
    fs.writeFileSync(outPath, numbered, 'utf8');
    console.log(`Wrote numbered file: ${outPath}`);
  } catch (err) {
    console.error(`Error processing ${fp}: ${err.message}`);
  }
});
