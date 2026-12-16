import { guides, CATS } from '../data/guides.mjs';
import assert from 'node:assert/strict';
const want = { android: 8, iphone: 4, windows: 5, wifi: 4, battery: 3, bluetooth: 2, 'smart-tv': 2, 'app-errors': 2 };
for (const [c, n] of Object.entries(want)) assert.equal(guides.filter(g => g.cat === c).length, n, c);
assert.equal(guides.length, 30);
assert.equal(new Set(guides.map(g => g.slug)).size, 30);
for (const g of guides) {
  assert.ok(CATS[g.cat], g.slug);
  for (const k of ['title', 'summary', 'expect', 'pro']) assert.ok(g[k] && g[k].length > 10, g.slug + ' ' + k);
  for (const k of ['causes', 'steps', 'warnings']) assert.ok(g[k].length >= 1, g.slug + ' ' + k);
  assert.ok(g.steps.length >= 4, g.slug + ' steps');
  assert.match(g.source.url, /^https:\/\/(www\.samsung\.com|support\.apple\.com|support\.microsoft\.com|support\.google\.com)\//, g.slug);
}
console.log(guides.length + ' guides passed');
