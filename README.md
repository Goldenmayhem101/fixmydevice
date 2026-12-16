# FixMyDevice

Static site (no framework, no external fonts) with 30 troubleshooting guides.

- `node build.mjs` regenerates every page (set `SITE_URL` for the canonical origin).
- `node tests/data.test.mjs` checks guide counts per category and that each guide has a source.
- Guides are written from one official manufacturer support page each (linked in the guide). Menus vary by model.

Outstanding: re-check each source page periodically; add more guides; add the Cloudflare Web Analytics snippet via `ANALYTICS`.
