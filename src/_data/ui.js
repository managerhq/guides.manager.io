// Text of the site itself (not of the guides), per language: i18n/ui/<code>.json.
// A language file may leave keys out; English fills the gaps.
import fs from "node:fs";

const load = (code) => {
  const file = `i18n/ui/${code}.json`;
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
};
const merge = (base, over) => {
  const out = { ...base };
  for (const [key, value] of Object.entries(over ?? {})) {
    out[key] = value && typeof value === "object" && !Array.isArray(value) ? merge(base[key] ?? {}, value) : (value || base[key]);
  }
  return out;
};

export default function () {
  const languages = JSON.parse(fs.readFileSync("src/_data/languages.json", "utf8"));
  const english = load("en");
  return Object.fromEntries(languages.map(({ code }) => [code, code === "en" ? english : merge(english, load(code))]));
}
