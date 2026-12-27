// Turns the original CottonCraft handbook (index.html + images) into structured data and web assets.
// Usage: node scripts/import-handbook.mjs <folder containing the unzipped handbook>
// Output: content/generated/*.json and public/handbook/*. Nothing here is edited by hand.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder of the unzipped handbook.");
const out = "public/handbook";
const gen = "content/generated";
fs.mkdirSync(path.join(out, "steps"), { recursive: true });
fs.mkdirSync(gen, { recursive: true });

const html = fs.readFileSync(path.join(src, "index.html"), "utf8");
const IDS = ["quartet", "halo", "honey", "harbour", "skyline", "trio", "cloud", "sky"];

const text = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const latin = (s) => s.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
const num = (s) => Number(latin(s).replace(/[^0-9.]/g, ""));
const CORD = { সাদা: "ivory", মাস্টার্ড: "mustard", নীল: "sky" };
const cleanSvg = (s) =>
  s
    .replace(/href="([\w-]+\.(?:webp|jpg))"/g, 'href="/handbook/$1"')
    .replace(/url\(#(\w+)\)/g, "url(#hb-$1)")
    .replace(/class="(\w+)"/g, 'class="hb-$1"');
const drawing = (svg, caption) => {
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
  const sw = Number(svg.match(/--sw:([\d.]+)/)?.[1] ?? 0.2);
  const inner = cleanSvg(svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""));
  return { viewBox, sw, inner, caption };
};
const section = (main, heading) => {
  const at = main.indexOf(`<h2>${heading}`);
  if (at < 0) throw new Error("Missing section " + heading);
  return main.slice(at, main.indexOf("</section>", at));
};
const figures = (chunk) =>
  [...chunk.matchAll(/<figure[^>]*>\s*(<svg[\s\S]*?<\/svg>)\s*<figcaption>([\s\S]*?)<\/figcaption>/g)].map((m) => drawing(m[1], text(m[2])));

// 1. Technique symbols
const symbols = {};
for (const m of html.matchAll(/<symbol id="g-(\w+)" viewBox="([^"]+)"[^>]*>([\s\S]*?)<\/symbol>/g)) {
  symbols[m[1]] = { viewBox: m[2], inner: cleanSvg(m[3]).replace(/<rect width="\d+" height="\d+" fill="#e4f0f7"\/>/, "") };
}

// 2. Products
const products = {};
for (const id of IDS) {
  const start = html.indexOf(`<main id="v-${id}"`);
  const main = html.slice(start, html.indexOf("</main>", start));
  const views = figures(section(main, "তৈরি পণ্যের মাপ"));
  const parts = figures(section(main, "প্রতিটি অংশ আলাদা করে"));

  const rowTables = [];
  const rows = section(main, "সারি ধরে মাপ");
  for (const t of rows.matchAll(/<h3>([\s\S]*?)<\/h3>[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/g)) {
    const isWall = /দেয়াল/.test(t[1].normalize("NFC")) || /দেয়াল/.test(t[1]);
    rowTables.push({
      title: text(t[1]),
      kind: isWall ? "wall" : "base",
      rows: [...t[2].matchAll(/<tr>([\s\S]*?)(?=<tr>|$)/g)].map((r) => {
        const c = [...r[1].matchAll(/<td[^>]*>([\s\S]*?)(?=<td|<\/tr>|$)/g)].map((x) => text(x[1]));
        const cord = CORD[c[1]];
        if (!cord) throw new Error("Unknown cord " + c[1]);
        if (isWall) return { n: num(c[0]), cord, height: num(c[2]), around: num(c[3]) };
        const size = c[2].split("×").map(num);
        return { n: num(c[0]), cord, length: size[0], width: size[1] ?? size[0], cm: num(c[3]), totalM: num(c[4]) };
      }),
    });
  }

  const cords = section(main, "কর্ডের হিসাব");
  const cordTable = [...cords.matchAll(/<tr>([\s\S]*?)(?=<tr>|<\/tbody>)/g)]
    .map((r) => [...r[1].matchAll(/<td[^>]*>([\s\S]*?)(?=<td|<\/tr>|$)/g)].map((x) => text(x[1])))
    .filter((c) => c.length === 5)
    .map((c) => ({ part: c[0], ivory: num(c[1]), mustard: num(c[2]), sky: num(c[3]), total: num(c[4]) }));
  const threadM = num(text(cords).match(/প্রায় ([০-৯]+) মিটার/)?.[1] ?? text(cords).match(/([০-৯]+) মিটার/)[1]);

  const quality = [...section(main, "মান যাচাই").split("<h2>")[1].matchAll(/<li>\s*<b>([\s\S]*?)<\/b>([\s\S]*?)(?=<li>|<\/li>|<\/ul>)/g)].map((m) => ({ title: text(m[1]), detail: text(m[2]) }));
  const unsureChunk = main.slice(main.indexOf("<h2>যা এখনো নিশ্চিত নয়"));
  const unsure = [...unsureChunk.slice(0, unsureChunk.indexOf("</ul>")).matchAll(/<li>([\s\S]*?)(?=<li>|<\/li>|$)/g)].map((m) => text(m[1]));

  // Original step text and the 3D frames with their arrows
  const steps = [];
  const stepChunk = section(main, "ধাপে ধাপে তৈরি");
  const meta = await sharp(path.join(src, `${id}-steps.jpg`)).metadata();
  for (let f = 0; f < meta.height / 540; f++)
    await sharp(path.join(src, `${id}-steps.jpg`)).extract({ left: 0, top: f * 540, width: 720, height: 540 }).webp({ quality: 84 }).toFile(path.join(out, "steps", `${id}-${f}.webp`));
  for (const li of stepChunk.split(/<li[^>]*>/).slice(1)) {
    const title = text(li.match(/<h3>([\s\S]*?)<\/h3>/)[1]).replace(/^[০-৯]+\s*/, "");
    const fields = [...li.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map((m) => [text(m[1]), text(m[2])]);
    const frame = li.match(/<image href="\w+-steps\.jpg" y="(-?\d+)"[^>]*\/>([\s\S]*?)<\/svg>/);
    steps.push({ title, fields, ...(frame && { frame: Math.round(-Number(frame[1]) / 540), overlay: cleanSvg(frame[2]) }) });
  }
  products[id] = { views, parts, rowTables, cordTable, threadM, quality, unsure, steps };
}

// 3. "Your ten rows are not 4.0 cm" table
const adj = html.slice(html.indexOf("<h2>আপনার ১০ সারি"));
const adjust = [...adj.slice(0, adj.indexOf("</table>")).matchAll(/<tr>([\s\S]*?)(?=<tr>|<\/tbody>|$)/g)]
  .map((r) => [...r[1].matchAll(/<td[^>]*>([\s\S]*?)(?=<td|<\/tr>|$)/g)].map((x) => text(x[1])))
  .filter((c) => c.length === 5);
const NAMES = { quartet: "Quartet", halo: "Halo", honey: "Honey", harbour: "Harbour", skyline: "Skyline", trio: "Trio", cloud: "Cloud", sky: "Sky Crossbody" };
const adjustOut = Object.fromEntries(
  IDS.map((id) => {
    const row = adjust.find((c) => c[0].startsWith(NAMES[id]));
    return [id, Object.fromEntries([3.6, 3.8, 4.0, 4.2].map((w, i) => { const [turns, rows] = row[i + 1].split("+").map(num); return [w.toFixed(1), { turns, rows: rows ?? null }]; }))];
  }),
);

fs.writeFileSync(`${gen}/symbols.json`, JSON.stringify(symbols));
fs.writeFileSync(`${gen}/handbook.json`, JSON.stringify(products));
fs.writeFileSync(`${gen}/adjust.json`, JSON.stringify(adjustOut));
for (const f of fs.readdirSync(src)) if (/\.(webp|jpg)$/.test(f) && !/-steps\.jpg$/.test(f)) fs.copyFileSync(path.join(src, f), path.join(out, f));
console.log(Object.keys(symbols).length, "symbols;", IDS.map((i) => `${i}: ${products[i].views.length} views, ${products[i].parts.length} parts, ${products[i].rowTables.map((t) => t.kind + t.rows.length)}, ${products[i].steps.length} steps, ${products[i].quality.length} checks, ${products[i].unsure.length} unsure, cord rows ${products[i].cordTable.length}, thread ${products[i].threadM}`).join("\n"));
