// FixMyDevice static site generator. Run: node build.mjs
import { makeSite, esc } from './lib.mjs';
import { liveSection, livePage } from './live.mjs';
import { guides, CATS, REVIEWED } from './data/guides.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const ORIGIN = process.env.SITE_URL || 'https://fixmydevice.mannohydra.workers.dev';
const cfg = {
  root, origin: ORIGIN, name: 'FixMyDevice', key: 'fd', themeColor: '#0a7ea4', icon: 'wrench', fonts: 'family=Sora:wght@600;700;800&family=Manrope:wght@400;500;600;700;800',
  logoHtml: 'FixMy<em>Device</em>', searchPlaceholder: 'Search problems, e.g. not charging',
  tagline: 'Step-by-step device fixes, checked against official manufacturer guidance.',
  disclaimer: 'FixMyDevice is independent and not affiliated with Samsung, Apple, Microsoft or Google. Menus differ by model and software version. If a step risks your data, we say so: back up first. For hardware faults, contact the manufacturer or a qualified repair service. Headlines on the Device news page are pulled automatically from other publishers\' feeds and are not checked by FixMyDevice.',
  nav: [{ href: '/latest/', label: 'Device news' }, { href: '/guides/', label: 'All guides' }, { href: '/finder/', label: 'Problem Finder' }, { href: '/favorites/', label: 'Saved' }],
  analytics: process.env.ANALYTICS || '',
};
const site = makeSite(cfg);
const url = g => `/${g.cat}/${g.slug}/`;
const catList = Object.keys(CATS);
const LOOK = { android: ['smartphone', '#0f9d6e'], iphone: ['apple', '#64748b'], windows: ['laptop', '#1d63ed'], wifi: ['wifi', '#0a7ea4'], battery: ['battery', '#c26a06'], bluetooth: ['bluetooth', '#4f46e5'], 'smart-tv': ['tv', '#9333ea'], 'app-errors': ['alert-triangle', '#d03a3a'] };
const ico = c => `<i class="icon-${LOOK[c][0]}" aria-hidden="true"></i>`;

const index = guides.map(g => ({ slug: g.slug, title: g.title, cat: CATS[g.cat].name, url: url(g), desc: g.summary, tile: LOOK[g.cat][0], hue: LOOK[g.cat][1], meta: `<span>${esc(g.maker)}</span><span>${esc(g.device)}</span>`, text: [g.maker, g.device, g.problem, g.causes.join(' ')].join(' ') }));
site.out('assets/js/data.js', `window.SITE_INDEX=${JSON.stringify(index)};window.FD_GUIDES=${JSON.stringify(guides.map(g => ({ slug: g.slug, cat: g.cat, maker: g.maker, device: g.device, problem: g.problem, title: g.title, url: url(g) })))};window.FD_CATS=${JSON.stringify(CATS)};`);

const card = (g, i) => `<article class="card" data-cat="${g.cat}" data-text="${esc((g.title + ' ' + index[i].text).toLowerCase())}"><button class="favbtn" data-slug="${g.slug}" aria-pressed="false"></button><div class="tile" style="--h:${LOOK[g.cat][1]}" aria-hidden="true">${ico(g.cat)}</div><a class="cl" href="${url(g)}"><span class="badge">${CATS[g.cat].name}</span><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><div class="meta">${index[i].meta}</div></a></article>`;
const gi = g => guides.indexOf(g);

// ---- home
const makers = [...new Set(guides.map(g => g.maker))].filter(m => !m.startsWith('Routers'));
site.out('index.html', site.shell({
  url: '/', title: 'FixMyDevice: phone, PC and TV fixes from official manufacturer guidance', desc: `${guides.length} step-by-step guides for Samsung, Android, iPhone, Windows, Wi-Fi, battery, Bluetooth, Smart TV and app problems, each based on official support pages.`,
  body: `<section class="hero"><div class="wrap hgrid"><div>
<div class="pill"><i class="icon-badge-check" aria-hidden="true"></i>${guides.length} guides from official support pages</div>
<h1>Fix your phone, PC or TV, <em>step by step</em></h1><p class="lead">Plain-language fixes for common problems. Every guide links to the manufacturer page it came from, so you can check it yourself.</p>
<div class="searchbox has-btn"><i class="icon-search" aria-hidden="true"></i><input type="search" placeholder="What's wrong? Try &quot;not charging&quot;" aria-label="Search guides" autocomplete="off"><div class="qres"></div><button type="button" class="btn sbtn" data-go="/guides/" aria-label="Find fix"><i class="icon-arrow-right" aria-hidden="true"></i><span>Find fix</span></button></div>
<div class="try"><span>Try:</span><a href="/android/samsung-not-charging/">Phone won't charge</a><a href="/windows/windows-pc-running-slowly/">Slow PC</a><a href="/guides/?c=wifi">Wi-Fi</a><a href="/guides/?c=smart-tv">Smart TV</a></div>
<div class="trust"><span><i class="icon-link" aria-hidden="true"></i>Sources linked</span><span><i class="icon-zap" aria-hidden="true"></i>Fast on any phone</span><span><i class="icon-shield-check" aria-hidden="true"></i>Data warnings included</span></div></div>
<div class="vis" aria-hidden="true">
<div class="fc fc1"><h4><span class="ic" style="--h:#0f9d6e"><i class="icon-smartphone"></i></span>Phone not charging</h4><div class="row"><i class="icon-check"></i>Try another cable</div><div class="row"><i class="icon-check"></i>Clear the charging port</div><div class="row"><i class="icon-check"></i>Restart and update</div><div class="meter"><i style="width:66%"></i></div><div class="mini"><span>Step by step</span><span>Tick as you go</span></div></div>
<div class="fc fc2"><h4><span class="ic"><i class="icon-wifi"></i></span>Wi-Fi check</h4><div class="row"><i class="icon-check"></i>Restart the router</div><div class="row"><i class="icon-check"></i>Forget, then rejoin</div></div>
<div class="fc fc3"><h4><span class="ic" style="--h:#c26a06"><i class="icon-badge-check"></i></span>Official source</h4><div class="mini"><span>A Samsung, Apple, Microsoft or Google page is linked on every guide</span></div></div>
</div></div></section>
<section class="block" style="padding-bottom:6px"><div class="wrap"><nav class="rounds" aria-label="Device types">${catList.map(c => `<a class="round" style="--h:${LOOK[c][1]}" href="/guides/?c=${c}"><span class="ic">${ico(c)}</span>${CATS[c].name}</a>`).join('')}</nav></div></section>
<section class="block"><div class="wrap"><div class="finder" id="finder"><h2><i class="icon-search" aria-hidden="true"></i> Device Problem Finder</h2>
<div class="fgrid"><div><label for="f-cat">Category</label><select id="f-cat"></select></div><div><label for="f-maker">Manufacturer</label><select id="f-maker"></select></div><div><label for="f-model">Model (optional)</label><input id="f-model" type="text" placeholder="e.g. Galaxy S23, iPhone 13" autocomplete="off"></div><div><label for="f-prob">Problem</label><select id="f-prob"></select></div></div>
<div class="fres" id="f-res" aria-live="polite"></div><noscript><p><a href="/guides/">Browse all guides</a></p></noscript></div></div></section>
<section class="block"><div class="wrap"><div class="sh"><div><h2>Start with these</h2></div></div><div class="lede">${(g => `<a class="feature" style="--h:${LOOK[g.cat][1]}" href="${url(g)}">${ico(g.cat)}<span class="kick">${esc(CATS[g.cat].name)}</span><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><div class="meta"><span>${g.steps.length} steps</span><span>Official source linked</span></div></a>`)(guides.find(g => g.slug === 'samsung-phone-slow'))}<ol class="list">${['iphone-storage-full', 'windows-update-stuck', 'windows-no-sound', 'samsung-wifi-not-connecting', 'android-app-crashing'].map(s => guides.find(g => g.slug === s)).map(g => `<li><a href="${url(g)}"><span><b>${esc(g.title)}</b><small>${CATS[g.cat].name}</small></span></a></li>`).join('')}</ol></div></div></section>
<section class="block"><div class="wrap"><div class="sh"><div><h2>More common fixes</h2></div><a href="/guides/">All ${guides.length} guides <i class="icon-arrow-right" aria-hidden="true"></i></a></div><div class="grid">${['samsung-not-charging', 'iphone-wont-charge', 'windows-pc-running-slowly', 'windows-wifi-not-connecting', 'samsung-tv-wont-turn-on', 'iphone-storage-full'].map(s => card(guides.find(g => g.slug === s), gi(guides.find(g => g.slug === s)))).join('')}</div></div></section>
${liveSection("Device news and updates", "Updated automatically. Links open the original site.")}
<section class="block hidden"><div class="wrap"><div class="sh"><h2>Recently viewed</h2></div><div class="grid" id="recent"></div></div></section>
<section class="block"><div class="wrap why"><div><i class="icon-badge-check" aria-hidden="true"></i><b>Checked sources</b><p>Each guide is written from one official support page and dated.</p></div><div><i class="icon-alert-triangle" aria-hidden="true"></i><b>Honest warnings</b><p>If a step risks your data or needs a technician, the guide says so.</p></div><div><i class="icon-lock" aria-hidden="true"></i><b>No account</b><p>Saved guides stay in your own browser.</p></div></div></section>`, scripts: ['/assets/js/app.js'],
}));

// ---- guides list
site.out('guides/index.html', site.shell({
  url: '/guides/', title: `All ${guides.length} guides | FixMyDevice`, desc: 'Browse every FixMyDevice guide by category: Samsung and Android, iPhone, Windows, Wi-Fi, battery, Bluetooth, Smart TV and app errors.',
  body: `<div class="wrap"><div class="crumbs"><a href="/">Home</a> / Guides</div><h1>All guides</h1>
<div class="chips" id="cchips"><button class="chip" data-c="">All</button>${catList.map(c => `<button class="chip" data-c="${c}">${ico(c)}${CATS[c].name}</button>`).join('')}</div>
<div class="tools"><input type="search" id="gq" placeholder="Filter guides" aria-label="Filter guides"><strong id="gcount"></strong></div>
<div class="grid" id="guide-list">${guides.map(card).join('')}</div><div id="gnone" class="empty hidden">No guides match.</div></div>`, scripts: ['/assets/js/app.js'],
}));

// ---- finder page
site.out('finder/index.html', site.shell({
  url: '/finder/', title: 'Device Problem Finder | FixMyDevice', desc: 'Pick your device category, manufacturer and problem to jump straight to the right fix.',
  body: `<div class="wrap"><div class="crumbs"><a href="/">Home</a> / Problem Finder</div><h1>Device Problem Finder</h1><p class="lead">Choose what you have and what is wrong. Leave the model blank to see guides for every model; if you type a model, we show guides for that device family.</p>
<div class="finder" id="finder"><div class="fgrid"><div><label for="f-cat">Category</label><select id="f-cat"></select></div><div><label for="f-maker">Manufacturer</label><select id="f-maker"></select></div><div><label for="f-model">Model (optional)</label><input id="f-model" type="text" placeholder="e.g. Galaxy S23, iPhone 13" autocomplete="off"></div><div><label for="f-prob">Problem</label><select id="f-prob"></select></div></div><div class="fres" id="f-res" aria-live="polite"></div></div></div>`, scripts: ['/assets/js/app.js'],
}));

// ---- category-like route pages are the guides themselves; guide pages
for (const g of guides) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'HowTo', name: g.title, description: g.summary,
    step: g.steps.map((t, i) => ({ '@type': 'HowToStep', position: i + 1, text: t })),
    citation: g.source.url,
  };
  const rel = guides.filter(x => x.slug !== g.slug && (x.cat === g.cat || x.problem === g.problem)).slice(0, 3);
  site.out(`${g.cat}/${g.slug}/index.html`, site.shell({
    url: url(g), slug: g.slug, ogType: 'article', jsonld: ld, title: `${g.title}: step-by-step fix | FixMyDevice`, desc: g.summary,
    body: `<div class="wrap" id="guide-page" data-slug="${g.slug}"><div class="crumbs"><a href="/">Home</a> / <a href="/guides/?c=${g.cat}">${CATS[g.cat].name}</a></div>
<div class="gtitle"><span class="badge">${esc(g.maker)} &middot; ${esc(g.device)}</span><h1>${esc(g.title)}</h1><p class="lead">${esc(g.summary)}</p>
<p class="reviewed">Based on official guidance &middot; checked ${REVIEWED}</p>
<div class="tools noprint"><button class="btn alt favbtn" style="position:static;width:auto;height:auto;padding:10px 16px;border-radius:12px" data-slug="${g.slug}" aria-pressed="false"></button><button class="btn alt" id="printbtn" type="button">Print</button></div></div>
<div class="cols side"><div>
<div class="panel"><h2>Likely causes</h2><ul class="tick">${g.causes.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
<div class="panel"><h2>Steps</h2><ol class="steps">${g.steps.map(s => `<li>${esc(s)}<label class="donebox noprint"><input type="checkbox"> Done</label></li>`).join('')}</ol></div>
<div class="note expect"><strong>What you should see</strong><br>${esc(g.expect)}</div>
${g.alternatives.length ? `<div class="panel"><h2>Other things to try</h2><ul class="tick">${g.alternatives.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
</div><aside>
<div class="note warn"><strong>Warnings</strong><ul class="tick">${g.warnings.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
<div class="panel"><h3>When to get a professional</h3><p>${esc(g.pro)}</p></div>
<div class="panel srcbox"><h3>Source</h3><p><a href="${g.source.url}" rel="noopener" target="_blank">${esc(g.source.name)}</a></p><p>Steps are summarised from this official page. Menu names vary by model and software version, so check the source if yours differ.</p></div>
${rel.length ? `<div class="panel noprint"><h3>Related guides</h3>${rel.map(x => `<p><a href="${url(x)}">${esc(x.title)}</a></p>`).join('')}</div>` : ''}</aside></div></div>`, scripts: ['/assets/js/app.js'],
  }));
}

// ---- favorites
site.out('favorites/index.html', site.shell({
  url: '/favorites/', title: 'Saved guides | FixMyDevice', desc: 'Your saved FixMyDevice guides, stored on this device.', noindex: true,
  body: `<div class="wrap"><div class="crumbs"><a href="/">Home</a> / Saved</div><h1>Saved guides</h1><div class="grid" id="favs"></div></div>`, scripts: ['/assets/js/app.js'],
}));

const simple = (u, title, desc, html) => site.out(`${u}index.html`, site.shell({ url: u, title: `${title} | FixMyDevice`, desc, body: `<div class="wrap" style="max-width:760px;padding-top:30px">${html}</div>` }));
simple('/about/', 'About FixMyDevice', 'How FixMyDevice guides are written and sourced.', `<h1>About FixMyDevice</h1><p>FixMyDevice is a free set of ${guides.length} troubleshooting guides for common phone, PC, network and TV problems.</p><h2>How guides are written</h2><p>Each guide is written from one official support page published by the manufacturer (Samsung, Apple, Microsoft or Google). The source is linked at the bottom of every guide along with the date we last checked it. We do not invent procedures: if a manufacturer does not document a step, we do not include it.</p><h2>Limits</h2><p>Menu names and steps vary by model, region and software version. We are independent and are not affiliated with any manufacturer. Guides are not a substitute for professional repair when hardware is damaged.</p><h2>Corrections</h2><p>If a step is out of date, tell us and we will check it against the manufacturer's page.</p>`);
simple('/privacy/', 'Privacy', 'FixMyDevice privacy information.', `<h1>Privacy</h1><p>FixMyDevice does not ask you to create an account. Saved guides, recently viewed guides and your theme choice are stored in your own browser (local storage) and are not sent to our servers. The Device Problem Finder runs entirely in your browser.</p><p>The site may use privacy-friendly, cookieless analytics to count visits. If advertising is added in future, this page will be updated first.</p>`);
site.out('404.html', site.shell({ url: '/404.html', noindex: true, title: 'Page not found | FixMyDevice', desc: 'Page not found.', body: `<div class="wrap" style="padding:60px 18px;text-align:center"><h1>We couldn't find that page</h1><p><a class="btn" href="/guides/">Browse all guides</a></p></div>` }));

livePage(site, cfg.name, "Device news and updates", "Announcements and update news from device makers and tech sites, pulled in automatically. Each link opens the original publisher.");
site.finish();
console.log(`FixMyDevice: ${guides.length} guides, ${site.pages.length} indexable pages`);
