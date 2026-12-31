// The guides of every language as Markdown in one zip (/manager-guides-markdown.zip), for a program that
// shows the guides itself, such as Manager. The build runs this after the site is written
// (eleventy.config.js). On its own:
//   node scripts/archive.mjs [site folder, default _site]
//
// In the zip:
//   languages.json                 [{ code, name, native, dir }], English first
//   <lang>/index.json              that language's contents, in reading order:
//                                  { sections: [{ slug, title, description, guides: [{ slug, title, description, file, translated }] }] }
//   <lang>/<section>/<slug>.md     a guide, the same text as /<lang>/<section>/<slug>/index.md on the site:
//                                  names of things on screen as Manager shows them in that language, boxes
//                                  as quotes, no interactive examples
// English is in en/ like any other language. A guide not translated yet is there in English ("translated":
// false), so every language has every guide. Links between guides are written "/<section>/<slug>/" in
// every language, optionally with "#heading".
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

export const archiveName = "manager-guides-markdown.zip";

// A zip file: every entry deflated, names in UTF-8. Enough for any unzip program; no dependency needed.
function zip(entries) {
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [];
  const directory = [];
  let offset = 0;
  for (const [name, data] of entries) {
    const file = Buffer.from(name, "utf8");
    const packed = zlib.deflateRawSync(data, { level: 9 });
    const fields = Buffer.alloc(26); // the part that the local header and the directory entry share
    fields.writeUInt16LE(20, 0);          // version needed
    fields.writeUInt16LE(0x0800, 2);      // names are UTF-8
    fields.writeUInt16LE(8, 4);           // deflate
    fields.writeUInt16LE(time, 6);
    fields.writeUInt16LE(date, 8);
    fields.writeUInt32LE(zlib.crc32(data), 10);
    fields.writeUInt32LE(packed.length, 14);
    fields.writeUInt32LE(data.length, 18);
    fields.writeUInt16LE(file.length, 22);
    const local = Buffer.alloc(4);
    local.writeUInt32LE(0x04034b50);
    parts.push(local, fields, file, packed);
    const central = Buffer.alloc(6);
    central.writeUInt32LE(0x02014b50);
    central.writeUInt16LE(20, 4);         // version made by
    const rest = Buffer.alloc(14);        // comment length, disk, attributes: all zero
    rest.writeUInt32LE(offset, 10);
    directory.push(central, fields, rest, file);
    offset += 30 + file.length + packed.length;
  }
  const size = directory.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(size, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...directory, end]);
}

export function archive(site = "_site") {
  const json = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
  const languages = json("src/_data/languages.json");
  const sections = json("src/_data/sections.json");
  const english = json("i18n/ui/en.json").sections;
  const entries = [["languages.json", Buffer.from(JSON.stringify(languages, null, 1))]];
  for (const { code } of languages) {
    const prefix = code === "en" ? "" : code + "/";
    // The search index lists a language's guides in reading order, in English where there is no translation.
    const index = path.join(site, prefix, "search.json");
    if (!fs.existsSync(index)) continue;
    const local = fs.existsSync(`i18n/ui/${code}.json`) ? json(`i18n/ui/${code}.json`).sections ?? {} : {};
    const contents = sections.map(({ slug }) => ({
      slug,
      title: local[slug]?.title || english[slug].title,
      description: local[slug]?.description || english[slug].description,
      guides: [],
    }));
    for (const guide of json(index)) {
      // "/de/sales/sales-invoices/", or "/sales/sales-invoices/" when the guide exists only in English.
      const [section, slug] = guide.url.split("/").filter(Boolean).slice(-2);
      const file = `${section}/${slug}.md`;
      contents.find((item) => item.slug === section).guides.push({
        slug, title: guide.title, description: guide.description, file, translated: code === "en" || guide.url.startsWith("/" + prefix),
      });
      entries.push([`${code}/${file}`, fs.readFileSync(path.join(site, guide.url, "index.md"))]);
    }
    entries.push([`${code}/index.json`, Buffer.from(JSON.stringify({ sections: contents }, null, 1))]);
  }
  const data = zip(entries);
  fs.writeFileSync(path.join(site, archiveName), data);
  return data.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(`${archiveName}: ${(archive(process.argv[2]) / 1048576).toFixed(1)} MB`);
}
