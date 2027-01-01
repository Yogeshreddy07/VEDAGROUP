import fs from 'node:fs/promises';
import sharp from 'sharp';
const paths = [...(await fs.readdir('public/images/editorial')).map(n=>'/images/editorial/'+n), ...(await fs.readdir('public/images/team')).map(n=>'/images/team/'+n), '/images/london.jpg', '/images/architecture.jpg', '/videos/tower-bridge-poster-1080.jpg'];
const previews={};
for (const src of paths) previews[src]='data:image/webp;base64,'+(await sharp('public'+src).resize(40).webp({quality:45}).toBuffer()).toString('base64');
await fs.writeFile('lib/image-previews.json', JSON.stringify(previews));
