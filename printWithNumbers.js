#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('Usage: node tools/printWithNumbers.js <file1> [file2] ...');
  process.exit(1);
}

args.forEach((p) => {
  const fp = path.resolve(p);
  try {
    const content = fs.readFileSync(fp, 'utf8');
    console.log(`\n--- ${fp} ---\n`);
    content.split(/\r?\n/).forEach((line, idx) => {
      const num = String(idx + 1).padStart(4, ' ');
      console.log(`${num} | ${line}`);
    });
  } catch (err) {
    console.error(`Error reading ${fp}: ${err.message}`);
  }
});
