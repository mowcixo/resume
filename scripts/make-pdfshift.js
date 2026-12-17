const fs = require('fs');

const input = process.argv[2];
const output = process.argv[3];

if (!input || !output) {
  console.error('Usage: node make-pdfshift.js <input.html> <output.json>');
  process.exit(1);
}

const html = fs.readFileSync(input, 'utf8');
const payload = JSON.stringify({ source: html });
fs.writeFileSync(output, payload);
console.log(`Wrote ${output} (${payload.length} bytes)`);