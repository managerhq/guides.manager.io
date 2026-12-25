// The pages that exist once per language besides the guides: a home page and one page per section.
import fs from "node:fs";

export default function () {
  const languages = JSON.parse(fs.readFileSync("src/_data/languages.json", "utf8"));
  const sections = JSON.parse(fs.readFileSync("src/_data/sections.json", "utf8"));
  const prefix = (code) => (code === "en" ? "/" : `/${code}/`);
  return {
    homes: languages.map((language) => ({ lang: language.code, url: prefix(language.code) })),
    sections: languages.flatMap((language) => sections.map((item) => ({ lang: language.code, item, url: `${prefix(language.code)}${item.slug}/` }))),
  };
}
