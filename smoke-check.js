const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = __dirname;
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");
const script = read("app.js");
const styles = read("style.css");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "index.html contains duplicate IDs");

const referencedIds = [
  ...script.matchAll(/getElementById\(["']([^"']+)["']\)/g)
].map((match) => match[1]);
for (const id of referencedIds) {
  assert(ids.includes(id), `app.js references missing HTML ID: ${id}`);
}

assert(!/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i.test(html),
  "index.html must not depend on remote assets");
assert.equal(html.match(/id="mainContent"/g)?.length, 1, "one main content landmark is required");
assert.equal(html.match(/role="dialog"/g)?.length, 1, "one modal dialog is required");
assert(styles.includes("@media (prefers-reduced-motion: reduce)"),
  "reduced-motion styles are required");

const context = vm.createContext({
  document: { addEventListener() {} },
  window: {
    addEventListener() {},
    innerWidth: 1280,
    matchMedia() {
      return { matches: false };
    }
  }
});
new vm.Script(script, { filename: "app.js" }).runInContext(context);

const gifts = JSON.parse(vm.runInContext(
  "JSON.stringify(CHRISTMAS_WISHES)",
  context
));
const randomWishes = JSON.parse(vm.runInContext(
  "JSON.stringify(RANDOM_CHRISTMAS_WISHES)",
  context
));

assert.equal(gifts.length, 30, "the gift collection must contain 30 entries");
assert.equal(new Set(gifts.map((gift) => gift.id)).size, gifts.length,
  "gift IDs must be unique");
assert.equal(randomWishes.length, 40, "the random deck must contain 40 entries");

for (const gift of gifts) {
  for (const field of ["title", "icon", "wish", "affirmation", "theme"]) {
    assert.equal(typeof gift[field], "string", `gift ${gift.id} has an invalid ${field}`);
    assert(gift[field].trim(), `gift ${gift.id} has an empty ${field}`);
  }
}

for (const wish of randomWishes) {
  assert(wish.icon?.trim() && wish.text?.trim(), "random wishes require an icon and text");
}

console.log(
  `Smoke checks passed: ${gifts.length} gifts, ${randomWishes.length} random wishes, ` +
  `${ids.length} unique UI IDs, no remote assets.`
);
