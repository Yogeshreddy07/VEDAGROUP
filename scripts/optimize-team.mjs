// Prepares team portraits from "Team images/" into public/images/team as WebP.
import fs from 'node:fs/promises';
import sharp from 'sharp';
const out = 'public/images/team';
await fs.mkdir(out, { recursive: true });
const jobs = [
  ['Team images/Dr. K. Johnson.jpeg', 'k-johnson', { left: 330, top: 0, width: 860, height: 1066 }],
  ['Team images/Mr. Shivalkar Paramanandam.jpeg', 'shivalkar-paramanandam'],
  ['Team images/Dr. L. Suma Yadav.jpeg', 'suma-yadav'],
  ['Team images/Mr. Vivek Sankaran.jpeg', 'vivek-sankaran'],
  ['Team images/Mr. Rajkumar Rajarethinam.jpeg', 'rajkumar-rajarethinam'],
  ['Team images/Mr. Muthu Palaniappan.jpeg', 'muthu-palaniappan'],
  ['Team images/Mr. Selvaraj Venkatraman.jpeg', 'selvaraj-venkatraman'],
];
for (const [src, name, crop] of jobs) {
  let img = sharp(src).rotate();
  if (crop) img = img.extract(crop);
  const info = await img.resize({ width: 1000, height: 1250, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(`${out}/${name}.webp`);
  console.log(name, info.width, info.height, (info.size / 1024 | 0) + 'KB');
}
