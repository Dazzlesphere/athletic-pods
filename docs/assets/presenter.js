// Presenter bar: switch family or theme on the same page, jump between
// pages, or hide the bar. Not part of the site design.
(function () {
  var dataEl = document.getElementById('presenter-data');
  if (!dataEl) return;
  var d = JSON.parse(dataEl.textContent);
  var store = {
    get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { window.sessionStorage.removeItem(k); } catch (e) {} }
  };

  var bar = document.createElement('nav');
  bar.className = 'pz';
  bar.setAttribute('aria-label', 'Mockup presenter');

  var home = document.createElement('a');
  home.className = 'pz-home';
  var root = d.root || '../';
  home.href = root + 'index.html';
  home.title = 'All families, themes and pages';
  home.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg><span>Mockups</span>';
  bar.appendChild(home);

  // Family switch: same page in the other family (its home if it doesn't have
  // that page yet), in the variation at the same position.
  var fams = d.families || [];
  if (fams.length > 1) {
    var flab = document.createElement('label');
    flab.className = 'pz-pages pz-fam';
    var fsel = document.createElement('select');
    fsel.setAttribute('aria-label', 'Theme family');
    var pos = Math.max(0, d.themes.map(function (t) { return t.id; }).indexOf(d.theme));
    fams.forEach(function (f) {
      var o = document.createElement('option');
      var v = f.variations[Math.min(pos, f.variations.length - 1)];
      o.value = f.id === d.family ? '' : root + f.dir + v + '/' + (f.pages.indexOf(d.page) >= 0 ? d.page : 'index.html');
      o.textContent = f.name;
      if (f.id === d.family) o.selected = true;
      fsel.appendChild(o);
    });
    fsel.addEventListener('change', function () { if (fsel.value) window.location.href = fsel.value + window.location.search; });
    flab.appendChild(fsel);
    bar.appendChild(flab);
  }

  var seg = document.createElement('div');
  seg.className = 'pz-seg';
  seg.setAttribute('role', 'group');
  seg.setAttribute('aria-label', 'Theme');
  d.themes.forEach(function (t) {
    var a = document.createElement('a');
    a.href = '../' + t.id + '/' + d.page;
    a.className = 'pz-theme' + (t.id === d.theme ? ' is-on' : '');
    if (t.id === d.theme) a.setAttribute('aria-current', 'true');
    a.innerHTML = '<i style="background:' + t.color + '"></i>' + t.name;
    a.addEventListener('click', function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      store.set('pz-scroll', JSON.stringify({ page: d.page, ratio: max > 0 ? window.scrollY / max : 0 }));
    });
    seg.appendChild(a);
  });
  bar.appendChild(seg);

  var label = document.createElement('label');
  label.className = 'pz-pages';
  var sel = document.createElement('select');
  sel.setAttribute('aria-label', 'Page');
  var groups = {};
  d.pages.forEach(function (p) {
    if (!groups[p.group]) { groups[p.group] = document.createElement('optgroup'); groups[p.group].label = p.group; sel.appendChild(groups[p.group]); }
    var o = document.createElement('option');
    o.value = p.file; o.textContent = p.label;
    if (p.file === d.page) o.selected = true;
    groups[p.group].appendChild(o);
  });
  sel.addEventListener('change', function () { window.location.href = sel.value; });
  label.appendChild(sel);
  bar.appendChild(label);

  // Section views (only on pages that offer them): switch live, no reload.
  var views = d.views || [];
  if (views.length) {
    var vwrap = document.createElement('div');
    vwrap.className = 'pz-vw';
    var vbtn = document.createElement('button');
    vbtn.type = 'button';
    vbtn.className = 'pz-vbtn';
    vbtn.setAttribute('aria-expanded', 'false');
    vbtn.setAttribute('aria-controls', 'pz-views');
    vbtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Views</span>';
    var panel = document.createElement('div');
    panel.className = 'pz-views';
    panel.id = 'pz-views';
    panel.hidden = true;
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'Section views');
    var current = function (v) {
      var a = document.documentElement.getAttribute('data-' + v.key + '-view');
      return a || v.options[0][0];
    };
    var setView = function (v, val) {
      var root = document.documentElement;
      if (val === v.options[0][0]) root.removeAttribute('data-' + v.key + '-view');
      else root.setAttribute('data-' + v.key + '-view', val);
      store.set('pz-view-' + v.key, val);
      try {
        var u = new URL(window.location.href);
        if (val === v.options[0][0]) u.searchParams.delete(v.key); else u.searchParams.set(v.key, val);
        window.history.replaceState(null, '', u);
      } catch (e) {}
      syncLinks();
    };
    views.forEach(function (v) {
      var row = document.createElement('div');
      row.className = 'pz-vrow';
      var lab = document.createElement('span');
      lab.className = 'pz-vlabel';
      lab.id = 'pz-vl-' + v.key;
      lab.textContent = v.label;
      var segv = document.createElement('div');
      segv.className = 'pz-vseg';
      segv.setAttribute('role', 'group');
      segv.setAttribute('aria-labelledby', lab.id);
      v.options.forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = o[1];
        b.setAttribute('aria-pressed', String(current(v) === o[0]));
        b.addEventListener('click', function () {
          setView(v, o[0]);
          segv.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        });
        segv.appendChild(b);
      });
      row.appendChild(lab);
      row.appendChild(segv);
      panel.appendChild(row);
    });
    var open = function (v) {
      panel.hidden = !v;
      vbtn.setAttribute('aria-expanded', String(v));
      vbtn.classList.toggle('is-on', v);
    };
    vbtn.addEventListener('click', function () { open(panel.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); vbtn.focus(); } });
    document.addEventListener('click', function (e) { if (!panel.hidden && !vwrap.contains(e.target)) open(false); });
    vwrap.appendChild(vbtn);
    vwrap.appendChild(panel);
    bar.appendChild(vwrap);
  }

  // Theme links carry the current view choice, so a copied link shows the same views.
  function syncLinks() {
    seg.querySelectorAll('a').forEach(function (a) {
      a.href = a.getAttribute('href').split('?')[0] + window.location.search;
    });
  }
  syncLinks();

  var hide = document.createElement('button');
  hide.type = 'button';
  hide.className = 'pz-hide';
  hide.title = 'Hide presenter bar';
  hide.setAttribute('aria-label', 'Hide presenter bar');
  hide.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  bar.appendChild(hide);

  var show = document.createElement('button');
  show.type = 'button';
  show.className = 'pz-show';
  show.title = 'Show presenter bar';
  show.setAttribute('aria-label', 'Show presenter bar');
  show.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';

  function setHidden(v) {
    document.documentElement.classList.toggle('pz-hidden', v);
    if (v) store.set('pz-hidden', '1'); else store.del('pz-hidden');
  }
  hide.addEventListener('click', function () { setHidden(true); show.focus(); });
  show.addEventListener('click', function () { setHidden(false); });
  if (store.get('pz-hidden')) document.documentElement.classList.add('pz-hidden');

  document.body.appendChild(bar);
  document.body.appendChild(show);

  // Land at the same relative spot after switching theme.
  var saved = store.get('pz-scroll');
  if (saved) {
    store.del('pz-scroll');
    try {
      var s = JSON.parse(saved);
      if (s.page === d.page && s.ratio > 0) {
        window.addEventListener('load', function () {
          var max = document.documentElement.scrollHeight - window.innerHeight;
          window.scrollTo({ top: Math.round(s.ratio * max), behavior: 'instant' });
        });
      }
    } catch (e) {}
  }
})();
