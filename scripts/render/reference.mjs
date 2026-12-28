/** Small copies of the owner's reference photos. Usage: node scripts/render/reference.mjs <folder with the photos> [product ...] */
import path from "node:path";
import sharp from "sharp";
const from = process.argv[2];
const list = { haven: "69a58b90239c9d6e1249f66767f10d4c.jpg", flourish: "7a52b34ab05473d7d7eec11b0aa0c0e1.jpg", paw: "7addc15a1de3e1fa334879bf8d7d734a.jpg", ripple: "266896f6fe402b874f97f36989f5aee7.jpg", atelier: "63334da47dc48be9144ffd84a68ecce6.jpg", dawn: "920a5d7da29bc62ef47fc432a8d4cf1e.jpg", orb: "3d67c848fe720f86842c48f428a207b6.jpg", harvest: "f54503f3e82597f6307826cbd97f0abc.jpg", gather: "3ae84917a3407d863b5c05ad3a7a39ca.jpg" };
for (const [id, f] of Object.entries(list)) {
  if (process.argv[3] && !process.argv.includes(id, 3)) continue;
  const i = await sharp(path.join(from, f)).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/new/ref/${id}.webp`);
  console.log(id, i.width, i.height);
}
