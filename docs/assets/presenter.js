// Presenter bar: switch theme on the same page, jump between pages,
// or hide the bar. Not part of the site design.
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
  home.href = '../index.html';
  home.title = 'All themes and pages';
  home.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg><span>Mockups</span>';
  bar.appendChild(home);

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
