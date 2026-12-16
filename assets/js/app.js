/* FixMyDevice page scripts: problem finder, guide list filters, favorites page, guide step ticks. */
(function () {
  var C = window.SiteCore, G = window.FD_GUIDES || [], CATS = window.FD_CATS || {}, esc = C.esc;
  function uniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }

  // ---- finder
  var fc = document.getElementById('f-cat');
  if (fc) {
    var fm = document.getElementById('f-maker'), fp = document.getElementById('f-prob'), fmod = document.getElementById('f-model'), fr = document.getElementById('f-res');
    function opts(sel, vals, any) { var cur = sel.value; sel.innerHTML = '<option value="">' + any + '</option>' + vals.map(function (v) { return '<option value="' + esc(v[0]) + '">' + esc(v[1]) + '</option>'; }).join(''); if ([].some.call(sel.options, function (o) { return o.value === cur; })) sel.value = cur; }
    function pool(skip) { return G.filter(function (g) { return (skip === 'cat' || !fc.value || g.cat === fc.value) && (skip === 'maker' || !fm.value || g.maker === fm.value) && (skip === 'prob' || !fp.value || g.problem === fp.value); }); }
    function sync() {
      opts(fc, uniq(G.map(function (g) { return g.cat; })).map(function (c) { return [c, CATS[c].name]; }), 'Any category');
      opts(fm, uniq(pool('maker').map(function (g) { return g.maker; })).sort().map(function (m) { return [m, m]; }), 'Any manufacturer');
      opts(fp, uniq(pool('prob').map(function (g) { return g.problem; })).sort().map(function (m) { return [m, m]; }), 'Any problem');
    }
    function show() {
      var m = fmod.value.trim().toLowerCase(), list = pool('');
      if (m) list = list.filter(function (g) { return (g.device + ' ' + g.maker).toLowerCase().indexOf(m) >= 0 || m.split(/\s+/).some(function (w) { return w.length > 2 && (g.device + ' ' + g.maker + ' ' + g.title).toLowerCase().indexOf(w) >= 0; }); });
      if (!list.length) { fr.innerHTML = '<p>No guide matches that combination yet. <a href="/guides/">Browse all guides</a>.</p>'; return; }
      fr.innerHTML = list.slice(0, 8).map(function (g) { return '<a href="' + g.url + '">' + esc(g.title) + '<small>' + esc(g.maker) + ' &middot; ' + esc(g.device) + '</small></a>'; }).join('') + (list.length > 8 ? '<p><a href="/guides/">See all guides</a></p>' : '');
    }
    sync();
    [fc, fm, fp].forEach(function (s) { s.onchange = function () { sync(); show(); }; });
    fmod.oninput = show;
    show();
  }

  // ---- guides list
  var gl = document.getElementById('guide-list');
  if (gl) {
    var cards = [].slice.call(gl.children), st = { c: new URLSearchParams(location.search).get('c') || '', q: new URLSearchParams(location.search).get('q') || '' }, qi = document.getElementById('gq'), cnt = document.getElementById('gcount');
    function apply() {
      var n = 0, w = st.q.toLowerCase().split(/\s+/).filter(Boolean);
      cards.forEach(function (el) { var ok = (!st.c || el.dataset.cat === st.c) && w.every(function (x) { return el.dataset.text.indexOf(x) >= 0; }); el.classList.toggle('hidden', !ok); if (ok) n++; });
      cnt.textContent = n + (n === 1 ? ' guide' : ' guides'); document.getElementById('gnone').classList.toggle('hidden', n > 0);
      [].forEach.call(document.querySelectorAll('#cchips .chip'), function (c) { c.classList.toggle('on', c.dataset.c === st.c); });
    }
    [].forEach.call(document.querySelectorAll('#cchips .chip'), function (c) { c.onclick = function () { st.c = c.dataset.c; apply(); }; });
    qi.oninput = function () { st.q = qi.value; apply(); };
    qi.value = st.q; apply();
  }

  // ---- guide page: remember ticked steps for this session only
  var pr = document.getElementById('printbtn');
  if (pr) pr.onclick = function () { window.print(); };

  // ---- favorites page
  var fvp = document.getElementById('favs');
  if (fvp) {
    function fvdraw() { var items = C.favs().map(C.bySlug).filter(Boolean); C.fill(fvp, items, 'No saved guides yet. Tap the heart on any guide to keep it here.'); }
    C.onFavChange = fvdraw; fvdraw();
  }
})();
