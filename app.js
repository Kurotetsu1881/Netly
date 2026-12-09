/* Netly — Maaş Hesaplama · uygulama mantığı (kullanıcı ekranı + yönetici paneli) */
(function () {
  'use strict';
  const { Workbook, validate, isErr, formatValue, numToCol, colToNum, splitAddr } = window.NetlyEngine;
  const $root = document.getElementById('app');
  const MAAS = 'MAAŞ';

  /* ================= Yardımcılar ================= */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const k in (props || {})) {
      const v = props[k]; if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'value' || k === 'checked' || k === 'selected' || k === 'disabled' || k === 'readOnly') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(2)) { if (c === null || c === undefined || c === false) continue; el.append(c.nodeType ? c : document.createTextNode(c)); }
    return el;
  }
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* yok say */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* yok say */ } }
  };
  const sess = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* yok say */ } },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) { /* yok say */ } }
  };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const TRY = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const money = (v) => (typeof v === 'number' && isFinite(v)) ? TRY.format(v) : '—';
  const fmtNum = (n) => (typeof n === 'number') ? n.toLocaleString('tr-TR', { maximumFractionDigits: 6 }) : String(n ?? '');
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
  let toastTimer;
  function toast(msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = h('div', { class: 'toast', role: 'status' }); document.body.append(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
  }
  function parseNum(s) {
    s = String(s).trim().replace(/[\s₺%]/g, '');
    if (s === '' || s === '-') return 0;
    const ld = s.lastIndexOf('.'), lc = s.lastIndexOf(',');
    if (ld >= 0 && lc >= 0) { s = ld > lc ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.'); }
    else if (lc >= 0) s = s.replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    const n = Number(s); return isNaN(n) ? NaN : n;
  }
  /* Eski yayınlanmış yapılandırmaları yeni sürüme otomatik yükseltir (yayın yapmadan herkeste geçerli olur). */
  const GROUP_HEALTH = { 'TDP': 'E19', '10.0': 'E19', '10.3': 'E21' };
  function buildQuick(sheets, old) {
    const names = ['TDP', '10.0', '10.3'].filter((n) => sheets[n]);
    const zam = (old || []).find((g) => g.title === 'Zam') || { title: 'Zam', fields: [{ label: '6 aylık enflasyon farkı (%) — tüm sayfaları etkiler', sheet: '10.3', cell: 'C35', unit: '%' }] };
    const common = [];
    [[14, 15], [15, 20], [16, 27], [17, 35]].forEach(([r, rate]) => common.push({ label: 'Gelir vergisi %' + rate + ' dilimi üst sınırı', unit: '₺', targets: names.map((n) => ({ sheet: n, cell: 'M' + r })) }));
    common.push({ label: 'Brüt asgari ücret', unit: '₺', targets: names.map((n) => ({ sheet: n, cell: 'M18' })) });
    common.push({ label: 'SGK tavan ücreti', unit: '₺', targets: names.map((n) => ({ sheet: n, cell: 'M19' })) });
    common.push({ label: 'Gelir vergisi indirimi', unit: '₺', targets: names.map((n) => ({ sheet: n, cell: 'K11' })) });
    if (names.every((n) => typeof sheets[n].X37 === 'number')) common.push({ label: 'Sendika aidatı tavanı (zamsız)', unit: '₺', targets: names.map((n) => ({ sheet: n, cell: 'X37' })) });
    return [zam,
      { title: 'Yasal sabitler ve limitler (tüm gruplar için ortak — tek kalemde güncellenir)', fields: common },
      { title: 'Grup bazlı: İşveren özel sağlık sigortası', fields: names.map((n) => ({ label: n + ' grubu', sheet: n, cell: GROUP_HEALTH[n], unit: '₺' })) }];
  }
  function migrateConfig(c) {
    if (!c || !c.ui || !c.admin || !c.workbook) return c;
    if (!c.ui.projection) c.ui.projection = { months: 6, bonusMonths: [3, 6], cumulCell: 'G11', carryCell: 'G13', bonusCell: 'C13', bonusOn: 'VAR', bonusOff: 'YOK', carryOut: 'K16' };
    if (!c.admin.styles || typeof c.admin.styles !== 'object') c.admin.styles = {};
    if ((c.admin.quickVersion | 0) < 3) { c.admin.quick = buildQuick(c.workbook.sheets || {}, c.admin.quick); c.admin.quickVersion = 3; }
    return c;
  }

  /* Uzaktan gelen / içe aktarılan yapılandırmayı güvenle doğrula (biçim, boyut, tehlikeli anahtarlar). */
  const BAD_KEYS = ['__proto__', 'constructor', 'prototype'];
  function validateConfig(c) {
    try {
      if (!c || typeof c !== 'object') return false;
      const ui = c.ui, wb = c.workbook; if (!ui || !wb || !wb.sheets || typeof wb.sheets !== 'object') return false;
      if (!Array.isArray(ui.inputs) || ui.inputs.length === 0 || ui.inputs.length > 40) return false;
      for (const i of ui.inputs) {
        if (typeof i.id !== 'string' || typeof i.label !== 'string' || i.label.length > 80 || typeof i.cell !== 'string' || !/^[A-Z]{1,2}\d{1,3}$/.test(i.cell)) return false;
        if (i.type === 'select') { if (!Array.isArray(i.options) || i.options.length === 0 || i.options.length > 200) return false; for (const o of i.options) if (typeof o !== 'string' && typeof o !== 'number') return false; }
        else if (i.type !== 'number') return false;
      }
      if (!ui.result || ['matrah', 'brut', 'net'].some((k) => typeof ui.result[k] !== 'string')) return false;
      if (typeof ui.groupCell !== 'string' || !ui.groupSheet || typeof ui.groupSheet !== 'object') return false;
      if (typeof ui.appName !== 'string' || ui.appName.length > 40) return false;
      if (!wb.sheets[MAAS]) return false;
      let n = 0;
      for (const sn in wb.sheets) {
        if (BAD_KEYS.includes(sn) || !/^[\w.\- ÇĞİÖŞÜçğıöşü]{1,40}$/.test(sn)) return false;
        const sh = wb.sheets[sn]; if (!sh || typeof sh !== 'object') return false;
        for (const a in sh) {
          if (!/^[A-Z]{1,3}\d{1,4}$/.test(a)) return false;
          const v = sh[a];
          if (typeof v === 'string') { if (v.length > 3000) return false; } else if (typeof v !== 'number' && typeof v !== 'boolean') return false;
          if (++n > 20000) return false;
        }
      }
      if (!c.admin || !Array.isArray(c.admin.quick) || !Array.isArray(c.admin.tables)) return false;
      const stl = c.admin.styles;
      if (stl !== undefined) {
        if (!stl || typeof stl !== 'object' || Array.isArray(stl)) return false;
        let k = 0;
        for (const sn in stl) {
          if (BAD_KEYS.includes(sn) || !wb.sheets[sn]) return false;
          for (const a in stl[sn]) {
            const x = stl[sn][a]; if (!/^[A-Z]{1,3}\d{1,4}$/.test(a) || !x || typeof x !== 'object') return false;
            for (const key in x) {
              if ((key === 'bg' || key === 'fg') ? !/^#[0-9a-fA-F]{6}$/.test(x[key]) : (key === 'b' || key === 'i') ? x[key] !== 1 : key === 'al' ? !['l', 'c', 'r'].includes(x[key]) : true) return false;
            }
            if (++k > 20000) return false;
          }
        }
      }
      return true;
    } catch (e) { return false; }
  }

  /* ================= Durum ================= */
  const S = { cfg: null, wb: null, pubJSON: '', published: null, baseRev: 0, remoteRev: 0, admin: false, user: null, tab: 'quick', sheet: null, sel: 'A1' };

  function loadConfig() {
    return new Promise((res, rej) => {
      try { delete window.NETLY_CONFIG; } catch (e) { window.NETLY_CONFIG = undefined; }
      const s = document.createElement('script'); s.src = 'config.js?t=' + Date.now();
      s.onload = () => window.NETLY_CONFIG ? res(window.NETLY_CONFIG) : rej(new Error('Yapılandırma boş.'));
      s.onerror = () => rej(new Error('Yapılandırma dosyası yüklenemedi.'));
      document.head.append(s);
    });
  }
  function exportCfg(cfg) {
    const c = clone(cfg);
    for (const i of c.ui.inputs) { const sh = c.workbook.sheets[MAAS]; if (sh) sh[i.cell] = i.default; }
    return c;
  }
  function setCfg(cfg) {
    cfg = migrateConfig(cfg); S.cfg = cfg; S.wb = new Workbook(cfg.workbook.sheets);
    if (!S.sheet || !S.wb.hasSheet(S.sheet)) S.sheet = Object.keys(cfg.workbook.sheets).find((n) => n !== MAAS) || MAAS;
    restoreInputs();
  }
  function restoreInputs() {
    const saved = store.get('netly.inputs') || {};
    for (const i of S.cfg.ui.inputs) {
      let v = saved[i.id];
      if (i.type === 'select') { if (!i.options.some((o) => o === v)) v = i.default; }
      else v = (typeof v === 'number' && isFinite(v)) ? v : i.default;
      S.wb.setRaw(MAAS, i.cell, v === undefined ? 0 : v);
    }
  }
  function saveInputs() {
    const o = {}; for (const i of S.cfg.ui.inputs) o[i.id] = S.wb.getRaw(MAAS, i.cell); store.set('netly.inputs', o);
  }
  const isDirty = () => JSON.stringify(exportCfg(S.cfg)) !== S.pubJSON;
  const saveDraft = debounce(() => { store.set('netly.draft', exportCfg(S.cfg)); refreshAdminBadges(); }, 350);
  let draftTimer = 0;
  function touch() { S.wb.clear(); clearTimeout(draftTimer); draftTimer = setTimeout(saveDraft, 300); refreshPreview(); refreshAdminBadges(); }
  window.addEventListener('pagehide', () => { if (draftTimer) { clearTimeout(draftTimer); draftTimer = 0; try { saveDraft(); } catch (e) { /* yok say */ } } });

  /* ================= Hesap sonuçları ================= */
  const resVal = (k) => S.wb.get(MAAS, S.cfg.ui.result[k]);
  const numOrNull = (v) => (typeof v === 'number' ? v : null);
  function sheetForGroup() { const g = S.wb.get(MAAS, S.cfg.ui.groupCell); return S.cfg.ui.groupSheet[g] || null; }

  function scan(sheet, lc, vc, r1, r2, mode) {
    const out = [];
    for (let r = r1; r <= r2; r++) {
      const l = S.wb.get(sheet, lc + r), v = S.wb.get(sheet, vc + r);
      if (typeof l !== 'string') continue;
      const label = l.replace(/\s+/g, ' ').trim(); if (!label || label[0] === '-') continue;
      if (mode === 'mesai') { if (typeof v !== 'number') continue; }
      else if (typeof v !== 'number' && !isErr(v)) continue;
      const tot = /toplam|net ücret/i.test(label);
      if (mode === 'earn' && !tot && v === 0) continue;
      out.push({ label, v, tot });
    }
    return out;
  }

  /* ================= Kullanıcı ekranı ================= */
  let els = {};
  function fieldEl(inp) {
    const id = 'f-' + inp.id; let control;
    if (inp.type === 'select') {
      control = h('select', { id, 'aria-label': inp.label, onchange: (e) => { setInput(inp, inp.options[e.target.selectedIndex]); } },
        inp.options.map((o) => h('option', { value: String(o), selected: o === S.wb.getRaw(MAAS, inp.cell) }, String(o))));
      return h('label', { class: 'f' }, h('span', null, inp.label), h('div', { class: 'ctl' }, control));
    }
    const cur = S.wb.getRaw(MAAS, inp.cell);
    control = h('input', { id, type: 'text', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', value: cur ? fmtNum(cur) : '', 'aria-label': inp.label,
      oninput: (e) => { const t = e.target; t.value = t.value.replace(/[^\d.,\-]/g, ''); const n = parseNum(t.value); setInput(inp, isNaN(n) ? 0 : n); },
      onblur: (e) => { const n = S.wb.getRaw(MAAS, inp.cell); e.target.value = n ? fmtNum(n) : ''; },
      onfocus: (e) => { setTimeout(() => e.target.select && e.target.select(), 0); } });
    return h('label', { class: 'f' }, h('span', null, inp.label), h('div', { class: 'ctl' + (inp.unit ? ' has-u' : '') }, control, inp.unit ? h('i', { class: 'u' }, inp.unit) : null));
  }
  function setInput(inp, v) { S.wb.setRaw(MAAS, inp.cell, v); saveInputs(); updateResults(); }

  /* ---- Kullanıcı ayarları (tema + yazı boyutu; yalnızca bu cihazda saklanır) ---- */
  const THEMES = [['auto', 'Otomatik', ['#eef1f6', '#ffffff', '#0a2a5e']], ['light', 'Açık', ['#eef1f6', '#ffffff', '#0a2a5e']], ['dark', 'Koyu', ['#0b1220', '#131c30', '#8db3ff']],
    ['ocean', 'Okyanus', ['#e6f3f3', '#ffffff', '#0b5563']], ['sunset', 'Gün batımı', ['#fbf1e6', '#fffdf9', '#8a3a14']], ['emerald', 'Zümrüt', ['#e9f5ee', '#ffffff', '#14683f']]];
  const FSIZES = [['xs', 'Çok küçük'], ['s', 'Küçük'], ['m', 'Orta'], ['l', 'Büyük']];
  const THEME_COLOR = { auto: '#0a2a5e', light: '#0a2a5e', dark: '#0b1220', ocean: '#0b5563', sunset: '#8a3a14', emerald: '#14683f' };
  function loadPrefs() { let p = {}; try { p = JSON.parse(localStorage.getItem('netly.prefs') || '{}') || {}; } catch (e) { p = {}; } return { theme: THEMES.some((t) => t[0] === p.theme) ? p.theme : 'auto', fs: FSIZES.some((f) => f[0] === p.fs) ? p.fs : 'm' }; }
  function applyPrefs(p) {
    const r = document.documentElement;
    if (p.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', p.theme);
    if (p.fs === 'm') r.removeAttribute('data-fs'); else r.setAttribute('data-fs', p.fs);
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', p.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches ? '#0b1220' : THEME_COLOR[p.theme]);
  }
  function savePrefs(p) { try { localStorage.setItem('netly.prefs', JSON.stringify(p)); } catch (e) { /* yok say */ } applyPrefs(p); }
  function openSettings() {
    let p = loadPrefs(); const ov = h('div', { class: 'ov', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Ayarlar' });
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const draw = () => ov.replaceChildren(h('div', { class: 'sdlg' },
      h('h2', null, 'Ayarlar'), h('p', { class: 's', style: 'margin:0;color:var(--muted);font-size:calc(13px*var(--fs))' }, 'Bu ayarlar yalnızca bu cihazda geçerlidir.'),
      h('h3', null, 'Görünüm'),
      h('div', { class: 'opts' }, THEMES.map(([k, t, c]) => h('button', { class: 'opt', 'aria-pressed': String(p.theme === k), onclick: () => { p = { ...p, theme: k }; savePrefs(p); draw(); } },
        h('span', { class: 'sw' }, c.map((x) => h('i', { style: 'background:' + x }))), t))),
      h('h3', null, 'Yazı boyutu'),
      h('div', { class: 'opts' }, FSIZES.map(([k, t]) => h('button', { class: 'opt fsopt', 'aria-pressed': String(p.fs === k), onclick: () => { p = { ...p, fs: k }; savePrefs(p); draw(); } }, t))),
      h('div', { style: 'display:flex;gap:8px;margin-top:20px' },
        h('button', { class: 'btn ghost', onclick: () => { p = { theme: 'auto', fs: 'm' }; savePrefs(p); draw(); } }, 'Varsayılana dön'),
        h('button', { class: 'btn pri', onclick: close }, 'Tamam'))));
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey); draw(); document.body.appendChild(ov);
  }

  function renderUser() {
    const c = S.cfg, ui = c.ui;
    const inputs1 = ui.inputs.filter((i) => i.col === 1), inputs2 = ui.inputs.filter((i) => i.col !== 1);
    els = {};
    els.net = h('div', { class: 'big num' }); els.brut = h('b', { class: 'num' }); els.matrah = h('b', { class: 'num' });
    els.dockNet = h('b', { class: 'num' }); els.det = h('div'); els.hero = h('div', { class: 'hero' }, h('small', null, 'Net ücret'), els.net);
    els.dock = h('div', { class: 'dock', 'aria-hidden': 'true' }, h('div', { class: 'dock-in' }, h('div', null, h('small', null, 'Net ücret'), els.dockNet),
      h('button', { class: 'btn sm', onclick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) }, 'Girdiler ↑')));
    const detailsEl = h('details', { class: 'det', ontoggle: () => updateDetails() }, h('summary', null, 'Detaylı döküm'), els.det);
    els.detailsEl = detailsEl;
    els.proj = h('div'); els.projEl = h('details', { class: 'det', ontoggle: () => updateProjection() }, h('summary', null, '6 aylık dönem hesabı'), els.proj);

    const banner = (S.admin && S.cfg && isDirty()) ? h('div', { class: 'banner' }, h('b', null, 'Taslak önizleme'),
      'Yayınlanmamış değişiklikleriniz bu ekrana uygulanıyor. Kullanıcılar yayındaki sürümü görür.',
      h('button', { class: 'btn sm', onclick: () => { location.hash = '#admin'; } }, 'Yönetici paneli')) : null;

    const page = h('div', null,
      h('header', { class: 'top' }, h('div', { class: 'top-in' },
        h('div', { class: 'brand' }, h('img', { src: 'icons/logo-mark.png', alt: 'Netly logosu', width: 40, height: 41 }),
          h('div', null, h('b', null, ui.appName.toUpperCase()), h('span', null, ui.tagline))),
        h('div', { class: 'sp' }),
        h('button', { class: 'chip', 'aria-label': 'Ayarlar', onclick: openSettings }, '⚙ Ayarlar'),
        S.admin ? h('button', { class: 'chip on', onclick: () => { location.hash = '#admin'; } }, '⚙ Yönetici') : null)),
      h('main', { class: 'wrap' }, banner,
        h('div', { class: 'grid' },
          h('section', { class: 'card', 'aria-label': 'Girdiler' }, h('h2', null, 'Bilgilerinizi seçin'),
            h('div', { class: 'fields' },
              h('div', { class: 'stack' }, h('h3', null, 'Görev bilgileri'), inputs1.map(fieldEl)),
              h('div', { class: 'stack' }, h('h3', null, 'Mesai ve ek bilgiler'), inputs2.map(fieldEl)))),
          h('section', { class: 'card res stick', 'aria-label': 'Sonuç' },
            els.hero,
            h('div', { class: 'minis' }, h('div', { class: 'mini' }, h('small', null, 'Toplam brüt'), els.brut), h('div', { class: 'mini' }, h('small', null, 'Gelir matrahı'), els.matrah)),
            h('div', { class: 'acts' },
              h('button', { class: 'btn pri', onclick: shareResult }, 'Sonucu paylaş'),
              h('button', { class: 'btn ghost', onclick: resetInputs }, 'Sıfırla')),
            detailsEl, els.projEl,
            h('p', { class: 'hint' }, ui.note)))),
      h('footer', null, h('span', null, '© ' + ui.appName + (self.NETLY_VERSION ? ' · v' + self.NETLY_VERSION : '')), h('span', null, '·'), h('button', { class: 'lnk', onclick: () => { location.hash = '#admin'; } }, 'Yönetici girişi')),
      els.dock);
    $root.replaceChildren(page);
    updateResults();
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(([en]) => { els.dock.classList.toggle('show', !en.isIntersecting); }, { threshold: 0.1 });
      io.observe(els.hero);
    }
  }

  function updateResults() {
    if (!els.net) return;
    const net = resVal('net'), brut = resVal('brut'), mat = resVal('matrah');
    const bad = isErr(net) || typeof net !== 'number';
    els.net.className = 'big num' + (bad ? ' err' : '');
    els.net.textContent = bad ? 'Hesaplanamadı' : money(net);
    els.dockNet.textContent = bad ? '—' : money(net);
    els.brut.textContent = money(numOrNull(brut)); els.matrah.textContent = money(numOrNull(mat));
    if (bad && !els.errNote) { els.errNote = h('p', { class: 'hint', style: 'color:var(--red);padding:10px 20px;margin:0' }); els.hero.after(els.errNote); }
    if (els.errNote) { els.errNote.textContent = bad ? 'Seçimlerinize uygun bir hesap bulunamadı. İş grubu / iş-uçuş / kıdem seçimlerini kontrol edin.' + (S.admin && isErr(net) ? ' (' + net.__err + ')' : '') : ''; els.errNote.style.display = bad ? '' : 'none'; }
    updateDetails(); updateProjection();
  }
  const fmtRow = (r) => isErr(r.v) ? '—' : (/gün/i.test(r.label) ? String(r.v) : money(r.v));
  function secEl(title, rows, neg) {
    return rows.length ? h('div', { class: 'sec' }, title ? h('h3', null, title) : null,
      rows.map((r) => h('div', { class: 'row' + (r.tot ? ' tot' : '') + (neg && !r.tot ? ' neg' : '') }, h('span', null, r.label), h('span', { class: 'num' }, fmtRow(r))))) : null;
  }
  function updateDetails() {
    if (!els.det || !els.detailsEl || !els.detailsEl.open) return;
    const sh = sheetForGroup(); const box = [];
    if (!sh || !S.wb.hasSheet(sh)) { els.det.replaceChildren(h('p', { class: 'hint' }, 'Bu seçim için döküm bulunamadı.')); return; }
    const sec = (title, rows, neg) => secEl(title, rows, neg);
    box.push(sec('Kazançlar', scan(sh, 'B', 'E', 3, 30, 'earn')));
    box.push(sec('Kesintiler', scan(sh, 'G', 'H', 3, 30, 'earn'), true));
    box.push(sec('Matrahlar', scan(sh, 'J', 'K', 3, 28, 'base').filter((r) => !/^net ücret/i.test(r.label))));
    els.det.replaceChildren(...box.filter(Boolean));
  }

  /* ---- 6 aylık dönem: her ay bir önceki ayın kümüle vergi matrahı ve SGK devri ile devam eder ---- */
  const openMonths = new Set();
  function bracketRate(sh, mat) {
    const L = ['M14', 'M15', 'M16', 'M17'].map((a) => S.wb.get(sh, a));
    if (L.some((x) => typeof x !== 'number')) return null;
    return mat <= L[0] ? 15 : mat < L[1] ? 20 : mat < L[2] ? 27 : mat < L[3] ? 35 : 40;
  }
  function computeProjection() {
    const P = S.cfg.ui.projection, sh = sheetForGroup(), wb = S.wb;
    if (!P || !sh || !wb.hasSheet(sh)) return null;
    const orig = { cum: wb.getRaw(MAAS, P.cumulCell), carry: wb.getRaw(MAAS, P.carryCell), bonus: wb.getRaw(MAAS, P.bonusCell) };
    let cum = typeof orig.cum === 'number' ? orig.cum : 0;
    const start0 = typeof orig.carry === 'number' ? Math.max(0, orig.carry) : 0;
    /* SGK matrah devri: bir ayın devri izleyen ilk iki ayda kullanılabilir; 3. aya kalan kısım düşer (FIFO). */
    const LIFE = P.carryMonths || 2;
    let lots = start0 > 0 ? [{ amt: start0, age: 0 }] : [];
    const out = { start: { cum, carry: start0 }, months: [], error: null, life: LIFE };
    try {
      for (let m = 1; m <= P.months; m++) {
        const bonus = P.bonusMonths.includes(m);
        const carryIn = lots.reduce((s, l) => s + l.amt, 0);
        wb.setRaw(MAAS, P.cumulCell, cum); wb.setRaw(MAAS, P.carryCell, carryIn); wb.setRaw(MAAS, P.bonusCell, bonus ? P.bonusOn : P.bonusOff);
        const net = resVal('net'), brut = resVal('brut'), mat = resVal('matrah');
        if (typeof net !== 'number' || typeof brut !== 'number' || typeof mat !== 'number') { out.error = m; break; }
        const tot = wb.get(sh, P.carryOut), own = wb.get(sh, P.carryNewOut || 'K17');
        const R = typeof tot === 'number' ? tot : 0;
        const fresh = Math.min(R, typeof own === 'number' ? Math.max(0, own) : R);
        const oldLeft = Math.max(0, Math.min(carryIn, R - fresh));
        let used = carryIn - oldLeft;
        for (const l of lots) { const t = Math.min(l.amt, used); l.amt -= t; used -= t; }
        const expired = lots.filter((l) => l.age + 1 >= LIFE && l.amt > 0.005).reduce((s, l) => s + l.amt, 0);
        lots = lots.filter((l) => l.amt > 0.005 && l.age + 1 < LIFE).map((l) => ({ amt: l.amt, age: l.age + 1 }));
        if (fresh > 0.005) lots.push({ amt: fresh, age: 0 });
        const carryOut = lots.reduce((s, l) => s + l.amt, 0);
        out.months.push({ m, bonus, net, brut, mat, rate: bracketRate(sh, mat), carryIn, carryOut, expired, absorbed: carryIn - oldLeft - expired > 0 ? carryIn - oldLeft - expired : 0,
          earn: scan(sh, 'B', 'E', 3, 30, 'earn'), ded: scan(sh, 'G', 'H', 3, 30, 'earn') });
        cum = mat;
      }
    } finally {
      wb.setRaw(MAAS, P.cumulCell, orig.cum); wb.setRaw(MAAS, P.carryCell, orig.carry); wb.setRaw(MAAS, P.bonusCell, orig.bonus); wb.clear();
    }
    return out;
  }
  function updateProjection() {
    if (!els.proj || !els.projEl || !els.projEl.open) return;
    const d = computeProjection();
    if (!d) { els.proj.replaceChildren(h('p', { class: 'hint' }, 'Bu seçim için dönem hesabı yapılamıyor.')); return; }
    const P = S.cfg.ui.projection;
    const kids = [h('p', { class: 'hint', style: 'padding:0 18px 8px' },
      'Başlangıç: Kümüle Gelir ' + money(d.start.cum) + ' · Vergi Devri ' + money(d.start.carry) + ' (yukarıdaki alanlardan). Her ay bir önceki ayın kümüle vergi matrahından devam eder; ' +
      P.bonusMonths.join('. ve ') + '. aylar ikramiyeli hesaplanır. Mesai, izin ve diğer girişler her ay aynı kabul edilir.'),
      h('div', { class: 'hint', style: 'padding:0 18px 10px;color:var(--ink)' }, h('b', null, 'Nasıl kullanılmalı? '),
        'Hesap, 6’şar aylık dönemler için sağlıklı sonuç verir. ',
        h('b', null, 'İlk 6 ay (Ocak–Haziran): '), 'Kümüle Gelir 0 seçilmeli, Vergi Devri ise Aralık ayındaki değere göre girilmelidir. ',
        h('b', null, 'İkinci 6 ay (Temmuz–Aralık): '), 'Kümüle Gelir ve Vergi Devri alanlarına Haziran ayının değerleri girilmelidir.'),
      h('div', { class: 'hint', style: 'padding:0 18px 10px;color:var(--ink)' }, h('b', null, 'SGK devri süresi: '),
        'Bir ayın SGK matrah devri izleyen ilk ' + d.life + ' ayda (tavanın altında kalan matrahlara eklenerek) kullanılabilir; ' + (d.life + 1) + '. aya kalan kısım hesaba katılmaz ve “Süresi dolup düşen devir” olarak gösterilir. Girdiğiniz başlangıç devri, önceki ayın devri sayılır.')];
    const head = h('div', { class: 'prow head' }, h('span', null, 'Ay'), h('span', null, 'Brüt'), h('span', null, 'Net'));
    const list = h('div', { class: 'plist' }, head);
    let tb = 0, tn = 0;
    for (const x of d.months) {
      tb += x.brut; tn += x.net;
      const body = h('div', { class: 'sec' },
        secEl('Kazançlar', x.earn), secEl('Kesintiler', x.ded, true),
        secEl('Dönem sonu', [{ label: 'Kümüle vergi matrahı', v: x.mat }, { label: 'Bu aya gelen SGK devri', v: x.carryIn }, { label: 'Süresi dolup düşen devir', v: x.expired }, { label: 'Sonraki aya SGK devri', v: x.carryOut }].filter((r) => r.v > 0 || /Kümüle/.test(r.label))),
        x.rate ? h('div', { class: 'row' }, h('span', null, 'Vergi dilimi'), h('span', { class: 'num' }, '%' + x.rate)) : null);
      list.append(h('details', { class: 'mo', open: openMonths.has(x.m), ontoggle: (e) => { if (e.target.open) openMonths.add(x.m); else openMonths.delete(x.m); } },
        h('summary', { class: 'prow' }, h('span', null, x.m + '. Ay', x.bonus ? h('i', { class: 'tag' }, 'ikramiyeli') : null), h('span', { class: 'num' }, money(x.brut)), h('b', { class: 'num' }, money(x.net))), body));
    }
    if (d.months.length) {
      list.append(h('div', { class: 'prow tot' }, h('span', null, 'Toplam'), h('span', { class: 'num' }, money(tb)), h('b', { class: 'num' }, money(tn))));
      list.append(h('div', { class: 'prow avg' }, h('span', null, 'Aylık ortalama'), h('span', { class: 'num' }, money(tb / d.months.length)), h('b', { class: 'num' }, money(tn / d.months.length))));
    }
    kids.push(list);
    if (d.error) kids.push(h('p', { class: 'hint', style: 'color:var(--red)' }, d.error + '. ayda hesaplanamadı; seçimlerinizi kontrol edin.'));
    els.proj.replaceChildren(...kids);
  }
  function resetInputs() {
    for (const i of S.cfg.ui.inputs) S.wb.setRaw(MAAS, i.cell, i.default); saveInputs(); renderUser(); toast('Girdiler sıfırlandı');
  }
  async function shareResult() {
    const g = (id) => { const i = S.cfg.ui.inputs.find((x) => x.id === id); return i ? S.wb.getRaw(MAAS, i.cell) : ''; };
    const text = `${S.cfg.ui.appName} · Maaş hesabı\nİş grubu: ${g('group')} · İş/Uçuş: ${g('grade')} · Kıdem: ${g('seniority')}\nToplam brüt: ${money(numOrNull(resVal('brut')))}\nNet ücret: ${money(numOrNull(resVal('net')))}`;
    try { if (navigator.share) { await navigator.share({ title: S.cfg.ui.appName, text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast('Sonuç panoya kopyalandı'); } catch (e) { toast('Paylaşım bu cihazda desteklenmiyor'); }
  }

  /* ================= Yönetici: kimlik doğrulama (Firebase Auth + TOTP) ================= */
  const BE = window.NetlyBackend;
  const inputStyle = 'width:100%;height:48px;border-radius:12px;border:1.5px solid var(--line);background:var(--field);padding:0 14px;font-size:calc(16px*var(--fs))';
  const pTxt = (t) => h('p', { style: 'color:var(--muted);margin:0 0 12px;font-size:calc(14px*var(--fs))' }, t);
  const outBtn = () => h('button', { class: 'btn', onclick: () => doSignOut() }, 'Çıkış yap');
  const adminGranted = () => !!(S.user && S.user.isAdmin);
  function authErr(e) {
    const c = (e && e.code) || '';
    if (c === 'auth/too-many-requests') return 'Çok fazla deneme. Bir süre bekleyip tekrar deneyin.';
    if (c === 'auth/network-request-failed') return 'Ağ hatası. Bağlantınızı kontrol edin.';
    if (c === 'auth/invalid-verification-code' || c === 'auth/code-expired') return 'Doğrulama kodu hatalı veya süresi dolmuş.';
    if (c === 'auth/requires-recent-login') return 'Güvenlik için çıkış yapıp yeniden giriş yapın.';
    if (/invalid-credential|wrong-password|user-not-found|invalid-email|user-disabled/.test(c)) return 'E-posta veya şifre hatalı.';
    return 'İşlem başarısız. Lütfen tekrar deneyin.';
  }
  function authCard(subtitle, ...kids) {
    return h('div', { class: 'card login' },
      h('div', { class: 'brand', style: 'margin-bottom:14px' }, h('img', { src: 'icons/logo-mark.png', alt: '', width: 40, height: 41 }), h('div', null, h('b', null, 'NETLY'), h('span', null, subtitle))), kids);
  }
  function loginCard() {
    const em = h('input', { type: 'email', autocomplete: 'username', placeholder: 'E-posta', 'aria-label': 'E-posta', style: inputStyle });
    const pw = h('input', { type: 'password', autocomplete: 'current-password', placeholder: 'Şifre', 'aria-label': 'Şifre', style: inputStyle + ';margin-top:10px' });
    const msg = h('div', { class: 'msg err' });
    const btn = h('button', { class: 'btn pri', onclick: () => go() }, 'Giriş');
    const go = async () => {
      msg.className = 'msg err'; msg.textContent = ''; btn.disabled = true;
      try { await BE.signIn(em.value.trim(), pw.value); pw.value = ''; }
      catch (e) { msg.textContent = authErr(e); } finally { btn.disabled = false; }
    };
    pw.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    setTimeout(() => em.focus(), 50);
    return authCard('Yönetici girişi', em, pw, msg,
      h('div', { style: 'display:flex;gap:8px;margin-top:14px;flex-wrap:wrap' }, btn, h('button', { class: 'btn', onclick: () => { location.hash = ''; } }, 'Vazgeç')),
      h('button', { style: 'margin-top:10px;background:none;border:0;color:var(--muted);text-decoration:underline;cursor:pointer;padding:6px 0', onclick: async () => {
        if (!em.value.trim()) { msg.className = 'msg err'; msg.textContent = 'Önce e-posta adresinizi yazın.'; return; }
        await BE.resetPassword(em.value.trim()); msg.className = 'msg ok'; msg.textContent = 'Hesap varsa şifre sıfırlama e-postası gönderildi.';
      } }, 'Şifremi unuttum'));
  }
  function authView() {
    let view;
    if (!BE.enabled) view = authCard('Yönetici', pTxt('Firebase yapılandırılmamış. firebase-config.js dosyasını doldurun (KURULUM.md).'), h('button', { class: 'btn', onclick: () => { location.hash = ''; } }, 'Geri'));
    else if (!S.user) view = loginCard();
    else if (!S.user.isAdmin) view = authCard('Yetki yok', pTxt('Bu hesap yönetici olarak tanımlı değil.'), outBtn());
    else { renderAdmin(); return; }
    $root.replaceChildren(view);
  }
  async function doSignOut() { try { await BE.signOut(); } catch (e) { /* yok say */ } location.hash = ''; }
  let idleT;
  function armIdle() { clearTimeout(idleT); if (!S.admin) return; idleT = setTimeout(async () => { await doSignOut(); toast('Oturum süresi doldu; yeniden giriş yapın'); }, BE.idleMinutes * 60000); }
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, armIdle, { passive: true }));

  let previewEl, badgeEl;
  function refreshPreview() {
    if (!previewEl) return;
    const net = resVal('net');
    previewEl.textContent = isErr(net) ? 'Net: hesaplanamadı (' + net.__err + ')' : 'Net: ' + money(numOrNull(net));
  }
  function refreshAdminBadges() {
    if (!badgeEl) return;
    const d = isDirty(); badgeEl.className = 'badge ' + (d ? 'dirty' : 'ok'); badgeEl.textContent = (d ? 'Taslak (yayınlanmadı)' : 'Yayındakiyle aynı') + ' · rev ' + S.remoteRev;
  }

  const TABS = [['quick', 'Hızlı ayarlar'], ['tables', 'Tablolar'], ['cells', 'Hücre / formül editörü'], ['inputs', 'Giriş alanları'], ['publish', 'Yayınla & geçmiş'], ['security', 'Hesap güvenliği']];
  function renderAdmin() {
    if (!adminGranted()) return authView();
    previewEl = h('span', { class: 'badge num' }); badgeEl = h('span', { class: 'badge' });
    const body = h('div', { class: 'panel' });
    const draw = () => {
      body.replaceChildren(S.tab === 'quick' ? quickPanel() : S.tab === 'tables' ? tablesPanel() : S.tab === 'cells' ? cellsPanel() : S.tab === 'inputs' ? inputsPanel() : S.tab === 'security' ? securityPanel() : publishPanel());
      tabs.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', t.dataset.k === S.tab ? 'true' : 'false'));
    };
    const tabs = h('div', { class: 'tabs', role: 'tablist' }, TABS.map(([k, t]) => h('button', { class: 'tab', role: 'tab', 'data-k': k, onclick: () => { S.tab = k; draw(); } }, t)));
    $root.replaceChildren(h('div', { class: 'adm' },
      h('div', { class: 'adm-head' }, h('img', { src: 'icons/logo-mark.png', alt: '', width: 34, height: 35 }), h('h1', null, 'Netly Yönetici'), h('div', { class: 'sp' }), previewEl, badgeEl,
        h('button', { class: 'btn sm pri', onclick: () => { location.hash = ''; } }, 'Hesaplayıcıyı aç'),
        h('button', { class: 'btn sm', onclick: () => doSignOut() }, 'Çıkış')),
      tabs, body));
    draw(); refreshPreview(); refreshAdminBadges();
  }

  /* --- sayısal hücre alanı (hızlı ayarlar / tablolar); birden çok hedef hücreyi birlikte günceller --- */
  function numCell(targets, unit) {
    const vals = () => targets.map((t) => S.wb.getRaw(t.sheet, t.cell));
    const isTL = unit === '₺';
    const show = (v) => (typeof v !== 'number') ? String(v ?? '') : isTL ? Math.round(v).toLocaleString('tr-TR') : fmtNum(v);
    const v0 = vals(); const isF = v0.some((v) => typeof v === 'string' && v[0] === '=');
    const differ = new Set(v0.map((v) => String(v))).size > 1;
    const inp = h('input', { class: 'mini-in', type: 'text', inputmode: 'decimal', value: isF ? v0.find((v) => typeof v === 'string') : show(v0[0] ?? 0), readOnly: isF,
      title: isF ? 'Bu hücre bir formül; Hücre editöründen düzenleyin.' : '',
      style: 'width:100%;border-radius:10px;border:1.5px solid var(--line);background:var(--field);padding:0 ' + (unit ? '44px' : '12px') + ' 0 12px;text-align:right;font-weight:600' });
    if (!isF) {
      inp.addEventListener('input', () => { inp.value = inp.value.replace(/[^\d.,\-]/g, ''); const n = parseNum(inp.value); if (!isNaN(n)) { targets.forEach((t) => S.wb.setRaw(t.sheet, t.cell, n)); touch(); } });
      inp.addEventListener('blur', () => { inp.value = show(S.wb.getRaw(targets[0].sheet, targets[0].cell) ?? 0); });
      inp.addEventListener('focus', () => setTimeout(() => inp.select(), 0));
    }
    return h('div', null, h('div', { class: 'ctl' + (unit ? ' has-u' : '') }, inp, unit ? h('i', { class: 'u' }, unit) : null),
      differ && !isF ? h('small', { style: 'display:block;color:var(--red);margin-top:4px;font-size:calc(12px*var(--fs))' }, 'Sayfalarda farklı değerler vardı; değiştirirseniz hepsi eşitlenir.') : null);
  }
  function quickPanel() {
    return h('div', { class: 'panel' },
      h('div', { class: 'box card' }, h('h3', null, 'Nasıl çalışır?'), h('p', { class: 's', style: 'margin:0' }, 'Burada yaptığınız değişiklikler anında hesaplamaya uygulanır ve bu cihazda taslak olarak saklanır. Herkese açmak için “Yayınla & geçmiş” sekmesini kullanın.')),
      S.cfg.admin.quick.map((g) => h('div', { class: 'box card' }, h('h3', null, g.title),
        h('div', { class: 'kv' }, g.fields.map((f) => h('label', { class: 'f' }, h('span', { style: 'text-transform:none;letter-spacing:0;font-size:calc(12.5px*var(--fs))' }, f.label), numCell(f.targets || [{ sheet: f.sheet, cell: f.cell }], f.unit)))))));
  }
  function tablesPanel() {
    return h('div', { class: 'panel' }, S.cfg.admin.tables.map((t) => h('details', { class: 'card det' },
      h('summary', null, t.title), h('div', { class: 'box', style: 'padding-top:0' },
        h('div', { class: 'kv' }, t.rows.map((r) => h('label', { class: 'f' }, h('span', { style: 'text-transform:none;letter-spacing:0;font-size:calc(12.5px*var(--fs))' }, r.label), numCell([{ sheet: t.sheet, cell: r.cell }], t.unit))))))));
  }

  /* --- hücre editörü --- */
  function parseRawInput(txt) {
    txt = txt.trim(); if (txt === '') return null; if (txt[0] === '=') return txt;
    if (/^-?[\d.,\s]+$/.test(txt)) { const n = parseNum(txt); if (!isNaN(n)) return n; }
    return txt;
  }
  /* ======== Hücre editörü yardımcıları (Excel benzeri kopyala/yapıştır/biçim) ======== */
  const REF_RE = /(?:('(?:[^']|'')+'|[A-Za-zÇĞİÖŞÜçğıöşü_][\wÇĞİÖŞÜçğıöşü.]*)!)?(\$?)([A-Z]{1,3})(\$?)(\d{1,4})(?![\wÇĞİÖŞÜçğıöşü(])/y;
  const IDCH = /[\wÇĞİÖŞÜçğıöşü.$]/;
  const qSheet = (n) => "'" + n.replace(/'/g, "''") + "'";
  /* Formüldeki hücre başvurularını dönüştürür. map(sayfa, kol, satır, mutlakKol, mutlakSatır) → {c,r} | null */
  function rewriteRefs(f, cur, map, qualifyWith) {
    let out = '', i = 0; const n = f.length;
    while (i < n) {
      const ch = f[i];
      if (ch === '"') { let j = i + 1; while (j < n) { if (f[j] === '"') { if (f[j + 1] === '"') { j += 2; continue; } break; } j++; } out += f.slice(i, j + 1); i = j + 1; continue; }
      if (!(i > 0 && IDCH.test(f[i - 1]))) {
        REF_RE.lastIndex = i; const m = REF_RE.exec(f);
        if (m) {
          const explicit = m[1] ? (m[1][0] === "'" ? m[1].slice(1, -1).replace(/''/g, "'") : m[1]) : null;
          const sheet = explicit || cur;
          let c = colToNum(m[3]), r = +m[5];
          const res = map(sheet, c, r, !!m[2], !!m[4]);
          if (res && res.c >= 1 && res.r >= 1 && res.c <= 702 && res.r <= 9999) { c = res.c; r = res.r; }
          const pre = explicit ? m[1] + '!' : (qualifyWith ? qSheet(qualifyWith) + '!' : '');
          out += pre + m[2] + numToCol(c) + m[4] + r; i += m[0].length; continue;
        }
      }
      out += ch; i++;
    }
    return out;
  }
  const shiftFormula = (f, cur, dr, dc) => rewriteRefs(f, cur, (s, c, r, ac, ar) => ({ c: ac ? c : c + dc, r: ar ? r : r + dr }));
  const HEX = /^#[0-9a-fA-F]{6}$/;
  const FILLS = ['#fff2cc', '#fde4d0', '#fbd5d5', '#d9ead3', '#d0e7f7', '#e3d7f4', '#e6e6e6', '#ffe699', '#f4b183', '#ff9b9b', '#a9d18e', '#9dc3e6', '#c9b3ea', '#bfbfbf'];
  const FONTS = ['#000000', '#c00000', '#e36c0a', '#7f6000', '#00762f', '#0a2a5e', '#7030a0', '#7f7f7f', '#ffffff'];

  function cellsPanel() {
    const wb = S.wb; const names = Object.keys(wb.sheets);
    const wrap = h('div', { class: 'panel' });
    const msg = h('div', { class: 'msg' });
    const nm = h('div', { class: 'nm' }, S.sel);
    const bar = h('input', { type: 'text', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Formül çubuğu', placeholder: 'Değer veya =formül' });
    const valBox = h('span', { class: 'badge' });
    const sc = h('div', { class: 'sheet-scroll', tabindex: '0', 'aria-label': 'Hücre tablosu' });
    const info = (t, ok) => { msg.className = 'msg' + (ok === true ? ' ok' : ok === false ? ' err' : ''); msg.textContent = t; };
    let dims = { r: 6, c: 4 }, extend = 0, dragging = false;
    if (!S.anchor) S.anchor = S.sel;
    const A = (a) => splitAddr(a);
    const addr = (c, r) => numToCol(c) + r;
    const rng = () => { const p = A(S.anchor) || { col: 1, row: 1 }, q = A(S.sel) || p; return { c1: Math.min(p.col, q.col), c2: Math.max(p.col, q.col), r1: Math.min(p.row, q.row), r2: Math.max(p.row, q.row) }; };
    const styles = () => (S.cfg.admin.styles = S.cfg.admin.styles || {});
    const getSt = (sh, a) => (styles()[sh] || {})[a];
    const setSt = (sh, a, st) => {
      const all = styles(); const m = all[sh] = all[sh] || {};
      if (st && Object.keys(st).length) m[a] = st; else delete m[a];
      if (!Object.keys(m).length) delete all[sh];
    };
    const forRange = (r, fn) => { for (let y = r.r1; y <= r.r2; y++) for (let x = r.c1; x <= r.c2; x++) fn(addr(x, y), x, y); };

    /* ---- geri al / yinele ---- */
    const undo = S.undo = S.undo || [], redo = S.redo = S.redo || [];
    const snap = () => JSON.stringify({ s: wb.sheets, st: styles() });
    const restore = (js) => {
      const o = JSON.parse(js);
      for (const k of Object.keys(wb.sheets)) if (!(k in o.s)) delete wb.sheets[k];
      for (const k in o.s) { const t = wb.sheets[k] = wb.sheets[k] || {}; for (const a of Object.keys(t)) delete t[a]; Object.assign(t, o.s[k]); }
      S.cfg.admin.styles = o.st; wb.astCache.clear(); wb.clear();
    };
    const push = () => { undo.push(snap()); if (undo.length > 40) undo.shift(); redo.length = 0; };
    const doUndo = () => { if (!undo.length) return info('Geri alınacak işlem yok.'); redo.push(snap()); restore(undo.pop()); touch(); refresh(); select(S.sel, true); info('Geri alındı.', true); };
    const doRedo = () => { if (!redo.length) return info('Yinelenecek işlem yok.'); undo.push(snap()); restore(redo.pop()); touch(); refresh(); select(S.sel, true); info('Yinelendi.', true); };
    const done = (t) => { touch(); refresh(); showVal(); if (t) info(t, true); };

    /* ---- çizim ---- */
    function build() {
      const d = wb.sheets[S.sheet] || {}; let maxR = 6, maxC = 4; const used = new Set();
      for (const a in d) { const p = A(a); if (!p) continue; if (p.row > maxR) maxR = p.row; if (p.col > maxC) maxC = p.col; used.add(p.col); }
      maxR = Math.min(maxR + 1, 45); maxC = Math.min(maxC, 26); dims = { r: maxR, c: maxC };
      const thead = h('tr', null, h('th', { class: 'rh corner', title: 'Tümünü seç', 'data-all': '1' }, ''), ...Array.from({ length: maxC }, (_, i) => h('th', { 'data-col': i + 1, title: 'Sütunu seç', style: used.has(i + 1) ? '' : 'min-width:22px;padding:5px 2px' }, numToCol(i + 1))));
      const rows = [];
      for (let r = 1; r <= maxR; r++) {
        const tds = [h('th', { class: 'rh', 'data-row': r, title: 'Satırı seç' }, r)];
        for (let c = 1; c <= maxC; c++) tds.push(h('td', { 'data-a': addr(c, r) }));
        rows.push(h('tr', null, tds));
      }
      sc.replaceChildren(h('table', { class: 'sheet' }, h('thead', null, thead), h('tbody', null, rows)));
      refresh(); select(S.sel, true, S.anchor !== S.sel);
    }
    function refresh() {
      const R = rng(), cp = S.clip && S.clip.sheet === S.sheet ? S.clip : null;
      sc.querySelectorAll('td[data-a]').forEach((td) => {
        const a = td.dataset.a, raw = wb.getRaw(S.sheet, a), v = wb.get(S.sheet, a), p = A(a);
        const isF = typeof raw === 'string' && raw[0] === '=';
        const inR = p.col >= R.c1 && p.col <= R.c2 && p.row >= R.r1 && p.row <= R.r2;
        const inClip = cp && p.col >= cp.c1 && p.col <= cp.c2 && p.row >= cp.r1 && p.row <= cp.r2;
        td.className = (isF ? 'f ' : '') + (isErr(v) ? 'e ' : '') + (typeof v === 'number' ? 'n ' : '') + (inR ? 'in ' : '') + (a === S.sel ? 'sel ' : '') + (inClip ? (cp.cut ? 'cp cut' : 'cp') : '');
        td.textContent = raw === undefined ? '' : formatValue(v); td.title = isF ? raw : '';
        const st = getSt(S.sheet, a) || {};
        td.style.background = st.bg || ''; td.style.color = isErr(v) ? '' : (st.fg || (st.bg ? '#111' : ''));
        td.style.fontWeight = st.b ? '700' : ''; td.style.fontStyle = st.i ? 'italic' : '';
        td.style.textAlign = st.al === 'l' ? 'left' : st.al === 'c' ? 'center' : st.al === 'r' ? 'right' : '';
      });
      const nR = R.c1 === R.c2 && R.r1 === R.r2;
      nm.textContent = nR ? S.sel : addr(R.c1, R.r1) + ':' + addr(R.c2, R.r2);
    }
    function select(a, keep, ext) {
      S.sel = a; if (!ext) S.anchor = a; msg.textContent = ''; msg.className = 'msg';
      const raw = wb.getRaw(S.sheet, a); bar.value = raw === undefined ? '' : String(raw);
      refresh();
      const td = sc.querySelector('td[data-a="' + a + '"]'); if (td && !keep) td.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      showVal();
    }
    function showVal() {
      const R = rng(); const v = wb.get(S.sheet, S.sel); let t = 'Sonuç: ' + (v === null ? '(boş)' : formatValue(v));
      if (R.c1 !== R.c2 || R.r1 !== R.r2) { let sum = 0, cnt = 0; forRange(R, (a) => { const x = wb.get(S.sheet, a); if (typeof x === 'number') { sum += x; cnt++; } }); if (cnt) t += ' · Toplam ' + formatValue(Math.round(sum * 1e4) / 1e4) + ' · Sayı ' + cnt; }
      valBox.textContent = t;
    }
    function apply() {
      const raw = parseRawInput(bar.value);
      const err = typeof raw === 'string' ? validate(raw) : null;
      if (err) { info('Formül hatası: ' + err, false); return false; }
      push(); wb.setRaw(S.sheet, S.sel, raw); done(raw === null ? 'Hücre temizlendi.' : 'Uygulandı.'); return true;
    }
    bar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); if (apply()) { move(0, 1); sc.focus({ preventScroll: true }); } }
      else if (e.key === 'Escape') { select(S.sel, true, S.anchor !== S.sel); sc.focus({ preventScroll: true }); }
    });

    /* ---- hareket / seçim ---- */
    function move(dc, dr, ext) {
      const p = A(S.sel) || { col: 1, row: 1 };
      const c = Math.max(1, Math.min(26, p.col + dc)), r = Math.max(1, Math.min(dims.r + 5, p.row + dr));
      select(addr(c, r), false, ext);
    }
    const cellOf = (el) => (el && el.closest ? el.closest('td[data-a]') : null);
    let lastPT = 'mouse', edge = null;
    sc.addEventListener('pointerdown', (e) => { lastPT = e.pointerType || 'mouse'; }, true);
    const stopEdge = () => { if (edge) { clearInterval(edge); edge = null; } };
    function pick(e) {
      const t = e.target.closest ? e.target.closest('td[data-a],th') : null; if (!t) return;
      if (t.dataset.a) {
        if (e.shiftKey) select(t.dataset.a, true, true);
        else if (lastPT !== 'mouse' && extend === 2) { select(t.dataset.a, true, true); setExtend(0); }
        else if (lastPT !== 'mouse' && extend === 1) { select(t.dataset.a, true); setExtend(2); }
        else { select(t.dataset.a, true); dragging = true; }
      } else if (t.dataset.all) { S.anchor = 'A1'; select(addr(dims.c, dims.r), true, true); }
      else if (t.dataset.col) { const c = +t.dataset.col; S.anchor = addr(c, 1); select(addr(c, dims.r), true, true); }
      else if (t.dataset.row) { const r = +t.dataset.row; S.anchor = addr(1, r); select(addr(dims.c, r), true, true); }
    }
    sc.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;          /* sağ tık bağlam menüsüne ayrılmıştır */
      closeCtx(); e.preventDefault(); sc.focus({ preventScroll: true }); pick(e);   /* metin seçimini engeller */
    });
    let lastXY = null;
    const selectAt = () => { if (!lastXY) return; const td = cellOf(document.elementFromPoint(lastXY.x, lastXY.y)); if (td && td.dataset.a !== S.sel) select(td.dataset.a, true, true); };
    sc.addEventListener('mousemove', (e) => {
      if (!dragging) return; if (e.buttons !== 1) { dragging = false; stopEdge(); return; }
      lastXY = { x: e.clientX, y: e.clientY }; selectAt();
      /* yalnızca kenara çok yaklaşınca (veya dışına çıkınca) otomatik kaydır; seçim imleç altındaki hücreyi izler */
      const rc = sc.getBoundingClientRect();
      const dx = e.clientX > rc.right - 18 ? 14 : (e.clientX < rc.left + 46 && sc.scrollLeft > 0) ? -14 : 0;
      const dy = e.clientY > rc.bottom - 18 ? 14 : (e.clientY < rc.top + 34 && sc.scrollTop > 0) ? -14 : 0;
      stopEdge(); if (dx || dy) edge = setInterval(() => { sc.scrollLeft += dx; sc.scrollTop += dy; selectAt(); }, 45);
    });
    if (S.mouseUp) window.removeEventListener('mouseup', S.mouseUp);
    S.mouseUp = () => { dragging = false; stopEdge(); }; window.addEventListener('mouseup', S.mouseUp);
    sc.addEventListener('dragstart', (e) => e.preventDefault());
    sc.addEventListener('dblclick', (e) => { if (cellOf(e.target)) { bar.focus(); bar.select(); } });

    /* ---- sağ tık bağlam menüsü ---- */
    let ctx = null;
    function closeCtx() { if (ctx) { ctx.remove(); ctx = null; document.removeEventListener('mousedown', ctxAway, true); document.removeEventListener('keydown', ctxKey, true); window.removeEventListener('blur', closeCtx); } }
    const ctxAway = (e) => { if (ctx && !ctx.contains(e.target)) closeCtx(); };
    const ctxKey = (e) => { if (e.key === 'Escape') closeCtx(); };
    sc.addEventListener('contextmenu', (e) => {
      e.preventDefault(); closeCtx();
      const td = cellOf(e.target);
      if (td) { const p = A(td.dataset.a), R = rng(); if (!(p.col >= R.c1 && p.col <= R.c2 && p.row >= R.r1 && p.row <= R.r2)) select(td.dataset.a, true); }
      const run = (fn) => () => { closeCtx(); fn(); back(); };
      const it = (l, fn, hint) => h('button', { type: 'button', class: 'cit', onclick: run(fn) }, h('span', null, l), hint ? h('small', null, hint) : null);
      const hd = (t) => h('div', { class: 'chd' }, t);
      const sw = (colors, key) => h('div', { class: 'csw' }, colors.map((c) => h('button', { type: 'button', class: 'swc', style: 'background:' + c, title: c, 'aria-label': c, onclick: run(() => setColor(key, c)) })),
        h('button', { type: 'button', class: 'cno', title: 'Rengi kaldır', onclick: run(() => setColor(key, null)) }, '✕'));
      ctx = h('div', { class: 'ctx', role: 'menu' },
        it('Kes', () => doCopy(true), 'Ctrl+X'), it('Kopyala', () => doCopy(false), 'Ctrl+C'), it('Yapıştır', () => doPaste('all'), 'Ctrl+V'),
        hd('Özel yapıştır'), it('Sadece değerler', () => doPaste('values')), it('Sadece formüller', () => doPaste('formulas')), it('Formülü aynen (kaydırmadan)', () => doPaste('noshift')),
        it('Sadece biçim', () => doPaste('formats')), it('Aktararak', () => doPaste('transpose')),
        hd('Doldur'), it('Aşağı doldur', () => fill('down'), 'Ctrl+D'), it('Sağa doldur', () => fill('right'), 'Ctrl+R'),
        hd('Dolgu rengi'), sw(FILLS, 'bg'), hd('Yazı rengi'), sw(FONTS, 'fg'),
        hd('Biçim'), h('div', { class: 'crow' }, h('button', { type: 'button', class: 'tbtn b', onclick: run(() => toggle('b')) }, 'B'), h('button', { type: 'button', class: 'tbtn i', onclick: run(() => toggle('i')) }, 'I'),
          h('button', { type: 'button', class: 'tbtn', title: 'Sola', onclick: run(() => setAlign('l')) }, '⇤'), h('button', { type: 'button', class: 'tbtn', title: 'Ortala', onclick: run(() => setAlign('c')) }, '↔'), h('button', { type: 'button', class: 'tbtn', title: 'Sağa', onclick: run(() => setAlign('r')) }, '⇥')),
        hd('Temizle'), it('İçeriği sil', () => clearSel('values'), 'Del'), it('Biçimi temizle', () => clearSel('formats')), it('Hepsini temizle', () => clearSel('all')),
        hd('Düzen'), it('Geri al', doUndo, 'Ctrl+Z'), it('Yinele', doRedo, 'Ctrl+Y'));
      document.body.appendChild(ctx);
      const w = ctx.offsetWidth, hh = ctx.offsetHeight;
      ctx.style.left = Math.max(6, Math.min(e.clientX, innerWidth - w - 6)) + 'px'; ctx.style.top = Math.max(6, Math.min(e.clientY, innerHeight - hh - 6)) + 'px';
      document.addEventListener('mousedown', ctxAway, true); document.addEventListener('keydown', ctxKey, true); window.addEventListener('blur', closeCtx);
    });
    sc.addEventListener('scroll', closeCtx);

    /* ---- kopyala / kes / yapıştır ---- */
    function collect(cut) {
      const R = rng(), cells = [];
      for (let y = R.r1; y <= R.r2; y++) {
        const row = [];
        for (let x = R.c1; x <= R.c2; x++) {
          const a = addr(x, y); const v = wb.get(S.sheet, a); const st = getSt(S.sheet, a);
          row.push({ raw: wb.getRaw(S.sheet, a), val: isErr(v) ? null : v, st: st ? { ...st } : null });
        }
        cells.push(row);
      }
      const text = cells.map((r) => r.map((c) => (c.val === null || c.val === undefined ? '' : String(c.val).replace(/[\t\r\n]+/g, ' '))).join('\t')).join('\n');
      S.clip = { sheet: S.sheet, ...R, cells, cut: !!cut, text };
      try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => { }); } catch (e) { /* yok say */ }
      refresh();
    }
    function doCopy(cut) { collect(cut); info((cut ? 'Kesildi' : 'Kopyalandı') + ' — hedef hücreyi seçip Yapıştır’a basın.', true); }
    function pasteMove(cl) {
      const R = rng(); const dc = R.c1 - cl.c1, dr = R.r1 - cl.r1, src = cl.sheet, dst = S.sheet;
      if (!dc && !dr && src === dst) return info('Aynı yere taşınamaz.');
      const inSrc = (s, c, r) => s === src && c >= cl.c1 && c <= cl.c2 && r >= cl.r1 && r <= cl.r2;
      const tc2 = R.c1 + (cl.c2 - cl.c1), tr2 = R.r1 + (cl.r2 - cl.r1);
      if (tc2 > 702 || tr2 > 9999) return info('Hedef sınır dışında.', false);
      push();
      /* 1) tüm formüllerdeki başvuruları taşınan hücrelere yönlendir */
      for (const sn of Object.keys(wb.sheets)) for (const a of Object.keys(wb.sheets[sn])) {
        const v = wb.sheets[sn][a]; if (typeof v !== 'string' || v[0] !== '=') continue;
        const p = A(a); const moving = sn === src && p.col >= cl.c1 && p.col <= cl.c2 && p.row >= cl.r1 && p.row <= cl.r2;
        wb.sheets[sn][a] = rewriteRefs(v, sn, (s, c, r) => (inSrc(s, c, r) ? { c: c + dc, r: r + dr } : null), moving && src !== dst ? src : null);
      }
      /* 2) hücreleri (içerik + biçim) taşı */
      const SR = { c1: cl.c1, c2: cl.c2, r1: cl.r1, r2: cl.r2 }; const buf = [];
      forRange(SR, (a, x, y) => { const st = getSt(src, a); buf.push([x + dc, y + dr, wb.sheets[src][a], st ? { ...st } : null]); });
      forRange(SR, (a) => { delete wb.sheets[src][a]; setSt(src, a, null); });
      if (!wb.sheets[dst]) wb.sheets[dst] = {};
      for (const [x, y, raw, st] of buf) { const a = addr(x, y); if (raw === undefined) delete wb.sheets[dst][a]; else wb.sheets[dst][a] = raw; setSt(dst, a, st); }
      wb.astCache.clear(); S.clip = null; S.anchor = addr(R.c1, R.r1); S.sel = addr(tc2, tr2);
      done('Taşındı; bu hücrelere başvuran formüller güncellendi.'); select(S.sel, true, true);
    }
    function doPaste(mode, textRows) {
      const cl = S.clip;
      if (!textRows && !cl) return info('Önce bir hücre kopyalayın.', false);
      if (!textRows && cl.cut) return pasteMove(cl);
      let cells;
      if (textRows) { cells = textRows.map((r) => r.map((t) => { const v = parseRawInput(t); return { raw: v === null ? undefined : v, val: v, st: null }; })); mode = 'formulas'; }
      else { cells = cl.cells; if (mode === 'transpose') cells = cells[0].map((_, i) => cells.map((row) => row[i])); }
      const R = rng(); const h0 = cells.length, w0 = cells[0].length;
      const tile = h0 === 1 && w0 === 1 && (R.c1 !== R.c2 || R.r1 !== R.r2);
      const T = tile ? R : { c1: R.c1, r1: R.r1, c2: R.c1 + w0 - 1, r2: R.r1 + h0 - 1 };
      if (T.c2 > 702 || T.r2 > 9999) return info('Hedef sınır dışında.', false);
      push(); let bad = 0; const src = cl ? cl.sheet : S.sheet;
      if (!wb.sheets[S.sheet]) wb.sheets[S.sheet] = {};
      for (let y = T.r1; y <= T.r2; y++) for (let x = T.c1; x <= T.c2; x++) {
        const cell = tile ? cells[0][0] : cells[y - T.r1][x - T.c1]; if (!cell) continue;
        const a = addr(x, y); const sx = cl && !textRows ? (tile ? cl.c1 : cl.c1 + (x - T.c1)) : x, sy = cl && !textRows ? (tile ? cl.r1 : cl.r1 + (y - T.r1)) : y;
        if (mode !== 'formats') {
          let raw;
          if (mode === 'values') raw = cell.val === null || cell.val === undefined ? undefined : cell.val;
          else if (textRows || mode === 'noshift' || mode === 'transpose') raw = cell.raw;
          else raw = (typeof cell.raw === 'string' && cell.raw[0] === '=') ? shiftFormula(cell.raw, src, y - sy, x - sx) : cell.raw;
          if (typeof raw === 'string' && raw[0] === '=' && validate(raw)) { bad++; continue; }
          if (raw === undefined) delete wb.sheets[S.sheet][a]; else wb.sheets[S.sheet][a] = raw;
        }
        if (mode === 'all' || mode === 'formats' || mode === 'noshift' || mode === 'transpose') setSt(S.sheet, a, cell.st ? { ...cell.st } : null);
      }
      wb.astCache.clear(); S.anchor = addr(T.c1, T.r1); S.sel = addr(T.c2, T.r2);
      done({ values: 'Değerler yapıştırıldı.', formulas: 'Formüller yapıştırıldı.', formats: 'Biçim yapıştırıldı.', noshift: 'Formüller aynen yapıştırıldı.', transpose: 'Aktararak yapıştırıldı.' }[mode] || 'Yapıştırıldı.');
      select(S.sel, true, true);
      if (bad) info(bad + ' hücre geçersiz formül nedeniyle atlandı.', false);
    }
    function fill(dir) {
      const R = rng(); push();
      forRange(R, (a, x, y) => {
        const sx = dir === 'down' ? x : R.c1, sy = dir === 'down' ? R.r1 : y; if (sx === x && sy === y) return;
        const sa = addr(sx, sy), raw = wb.getRaw(S.sheet, sa);
        const nv = (typeof raw === 'string' && raw[0] === '=') ? shiftFormula(raw, S.sheet, y - sy, x - sx) : raw;
        if (nv === undefined) delete wb.sheets[S.sheet][a]; else wb.sheets[S.sheet][a] = nv;
        const st = getSt(S.sheet, sa); setSt(S.sheet, a, st ? { ...st } : null);
      });
      wb.astCache.clear(); done(dir === 'down' ? 'Aşağı dolduruldu.' : 'Sağa dolduruldu.');
    }
    function clearSel(what) {
      push(); forRange(rng(), (a) => { if (what !== 'formats') delete wb.sheets[S.sheet][a]; if (what !== 'values') setSt(S.sheet, a, null); });
      wb.astCache.clear(); done(what === 'values' ? 'İçerik silindi.' : what === 'formats' ? 'Biçim temizlendi.' : 'Hücreler temizlendi.'); select(S.sel, true, S.anchor !== S.sel);
    }
    function styleSel(fn, text) { push(); forRange(rng(), (a) => { const st = { ...(getSt(S.sheet, a) || {}) }; fn(st); setSt(S.sheet, a, st); }); done(text); }
    const toggle = (key) => { const R = rng(); const on = !(getSt(S.sheet, addr(R.c1, R.r1)) || {})[key]; styleSel((st) => { if (on) st[key] = 1; else delete st[key]; }); };
    const setColor = (key, col) => styleSel((st) => { if (col) st[key] = col; else delete st[key]; }, col ? 'Renk uygulandı.' : 'Renk kaldırıldı.');
    const setAlign = (al) => styleSel((st) => { if (al) st.al = al; else delete st.al; });

    /* ---- klavye ---- */
    sc.addEventListener('keydown', (e) => {
      const k = e.key, kl = k.toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (mod && kl === 'c') { e.preventDefault(); doCopy(false); }
      else if (mod && kl === 'x') { e.preventDefault(); doCopy(true); }
      else if (mod && kl === 'z') { e.preventDefault(); if (e.shiftKey) doRedo(); else doUndo(); }
      else if (mod && kl === 'y') { e.preventDefault(); doRedo(); }
      else if (mod && kl === 'd') { e.preventDefault(); fill('down'); }
      else if (mod && kl === 'r') { e.preventDefault(); fill('right'); }
      else if (mod && kl === 'b') { e.preventDefault(); toggle('b'); }
      else if (mod && kl === 'i') { e.preventDefault(); toggle('i'); }
      else if (mod && kl === 'a') { e.preventDefault(); S.anchor = 'A1'; select(addr(dims.c, dims.r), true, true); }
      else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); clearSel('values'); }
      else if (k === 'Escape') { S.clip = null; refresh(); }
      else if (k.startsWith('Arrow')) { e.preventDefault(); move(k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0, k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0, e.shiftKey); }
      else if (k === 'Tab') { e.preventDefault(); move(e.shiftKey ? -1 : 1, 0); }
      else if (k === 'Enter' || k === 'F2') { e.preventDefault(); bar.focus(); bar.select(); }
      else if (!mod && !e.altKey && k.length === 1) { e.preventDefault(); bar.focus(); bar.value = k; }   /* Excel gibi: yazmaya başlayınca hücreyi düzenle */
    });
    sc.addEventListener('paste', (e) => {
      e.preventDefault(); const t = (e.clipboardData && e.clipboardData.getData('text')) || '';
      if (S.clip && (!t || t === S.clip.text)) { doPaste('all'); return; }
      if (t) doPaste('formulas', t.replace(/\r/g, '').replace(/\n$/, '').split('\n').map((r) => r.split('\t')));
    });

    /* ---- araç çubuğu ---- */
    const back = () => sc.focus({ preventScroll: true });
    const tb = (label, title, fn, cls) => h('button', { class: 'tbtn ' + (cls || ''), type: 'button', title, 'aria-label': title, onmousedown: (e) => e.preventDefault(), onclick: () => { fn(); back(); } }, label);
    const menu = (label, title, items) => {
      const d = h('details', { class: 'tmenu' }, h('summary', { class: 'tbtn', title }, label),
        h('div', { class: 'tpop' }, items.map(([l, fn]) => h('button', { type: 'button', class: 'tit', onclick: () => { d.open = false; fn(); back(); } }, l))));
      return d;
    };
    const palette = (label, title, colors, key) => {
      const d = h('details', { class: 'tmenu' }, h('summary', { class: 'tbtn', title }, label),
        h('div', { class: 'tpop pal' },
          h('div', { class: 'sws' }, colors.map((c) => h('button', { type: 'button', class: 'swc', style: 'background:' + c, title: c, 'aria-label': c, onclick: () => { d.open = false; setColor(key, c); back(); } }))),
          h('div', { class: 'palrow' },
            h('label', { class: 'cust' }, 'Özel ', h('input', { type: 'color', value: key === 'bg' ? '#fff2cc' : '#c00000', onchange: (e) => { d.open = false; if (HEX.test(e.target.value)) setColor(key, e.target.value); back(); } })),
            h('button', { type: 'button', class: 'tit', onclick: () => { d.open = false; setColor(key, null); back(); } }, key === 'bg' ? 'Dolgu yok' : 'Otomatik'))));
      return d;
    };
    const rangeBtn = h('button', { class: 'tbtn', type: 'button', title: 'Yalnızca dokunmatik ekran için: açın, başlangıç hücresine sonra bitiş hücresine dokunun. Mouse ile sürükleyin veya Shift+tıklayın.', 'aria-pressed': 'false', onclick: () => setExtend(extend ? 0 : 1) }, '⛶ Dokunarak aralık');
    function setExtend(v) { extend = v; rangeBtn.setAttribute('aria-pressed', String(v > 0)); rangeBtn.classList.toggle('on', v > 0); info(v === 1 ? 'Başlangıç hücresine dokunun.' : v === 2 ? 'Şimdi bitiş hücresine dokunun.' : ''); }
    const toolbar = h('div', { class: 'tools', role: 'toolbar', 'aria-label': 'Hücre araçları' },
      tb('↶', 'Geri al (Ctrl+Z)', doUndo), tb('↷', 'Yinele (Ctrl+Y)', doRedo), h('span', { class: 'tsep' }),
      tb('Kopyala', 'Kopyala (Ctrl+C)', () => doCopy(false)), tb('Kes', 'Kes / taşı (Ctrl+X)', () => doCopy(true)),
      menu('Yapıştır ▾', 'Yapıştır seçenekleri', [['Yapıştır (tümü)', () => doPaste('all')], ['Sadece değerler', () => doPaste('values')], ['Sadece formüller', () => doPaste('formulas')],
        ['Formülü aynen (başvuruları kaydırma)', () => doPaste('noshift')], ['Sadece biçim (renk/yazı)', () => doPaste('formats')], ['Aktararak (satır↔sütun)', () => doPaste('transpose')]]),
      h('span', { class: 'tsep' }), tb('↓ Doldur', 'Aşağı doldur (Ctrl+D)', () => fill('down')), tb('→ Doldur', 'Sağa doldur (Ctrl+R)', () => fill('right')),
      menu('Temizle ▾', 'Temizle', [['İçeriği sil (Del)', () => clearSel('values')], ['Biçimi temizle', () => clearSel('formats')], ['Hepsini temizle', () => clearSel('all')]]),
      h('span', { class: 'tsep' }), tb('B', 'Kalın (Ctrl+B)', () => toggle('b'), 'b'), tb('I', 'İtalik (Ctrl+I)', () => toggle('i'), 'i'),
      tb('⇤', 'Sola yasla', () => setAlign('l')), tb('↔', 'Ortala', () => setAlign('c')), tb('⇥', 'Sağa yasla', () => setAlign('r')),
      palette('🎨 Dolgu', 'Dolgu rengi', FILLS, 'bg'), palette('A Yazı rengi', 'Yazı rengi', FONTS, 'fg'), rangeBtn);

    const picker = h('div', { class: 'sheetpick' }, names.map((n) => h('button', { class: 'chip' + (n === S.sheet ? ' on' : ''), onclick: () => { S.sheet = n; S.sel = 'A1'; S.anchor = 'A1'; wrap.replaceWith(cellsPanel()); } }, n === MAAS ? 'MAAŞ (giriş/sonuç)' : 'Sayfa ' + n)));
    wrap.append(
      h('div', { class: 'box card' }, h('h3', null, 'Excel’deki gibi düzenleyin'),
        h('p', { class: 's' }, 'Hücreye dokunun, çubuktan değer ya da formülü değiştirin. Sürükleyerek veya Shift ile aralık seçin; sütun/satır başlığına dokunarak tümünü seçin. Kopyala, Kes (taşır ve başvuruları günceller), Yapıştır (tümü / sadece değer / sadece formül / sadece biçim), doldurma, renk ve yazı biçimi, geri al desteklenir. Sayfalar arası başvuru: ', h('code', null, "'10.3'!K7"), ' · ', h('code', null, 'TDP!K7')),
        picker),
      h('div', { class: 'box card' },
        toolbar,
        h('div', { class: 'fbar', style: 'margin-top:8px' }, nm, bar, h('button', { class: 'btn pri sm', onclick: apply }, 'Uygula')),
        h('div', { style: 'display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap' }, valBox, msg),
        h('div', { style: 'margin-top:10px' }, sc),
        h('div', { class: 'legend' }, h('span', null, h('i', { style: 'background:color-mix(in srgb,var(--navy) 12%,transparent)' }), 'Formül'), h('span', null, 'Kısayollar: Ctrl+C/X/V · Ctrl+Z/Y · Ctrl+D/R · Del · Ok tuşları · F2/Enter düzenle'),
          h('span', null, 'Desteklenen: IF, IFS, AND, OR, NOT, SUM, MIN, MAX, ROUND, ABS, INT, AVERAGE, IFERROR, VLOOKUP'))));
    setTimeout(build, 0);
    return wrap;
  }

  /* --- giriş alanları --- */
  function inputsPanel() {
    const ui = S.cfg.ui;
    const txt = (val, on, wide) => h('input', { type: 'text', value: val, onchange: (e) => on(e.target.value), style: 'width:100%;height:42px;border-radius:10px;border:1.5px solid var(--line);background:var(--field);padding:0 12px;' + (wide ? '' : '') });
    const parseOpt = (s) => s.split(',').map((x) => x.trim()).filter((x) => x !== '').map((x) => (/^-?\d+(\.\d+)?$/.test(x) ? Number(x) : x));
    const gs = Object.entries(ui.groupSheet).map(([k, v]) => k + '=' + v).join('\n');
    const gsArea = h('textarea', { class: 'ta', onchange: (e) => {
      const m = {}; e.target.value.split('\n').forEach((l) => { const i = l.indexOf('='); if (i > 0) m[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
      ui.groupSheet = m; touch(); toast('Eşleşme güncellendi');
    } }, gs);
    return h('div', { class: 'panel' },
      h('div', { class: 'box card' }, h('h3', null, 'Giriş alanları'), h('p', { class: 's' }, 'Etiketleri, açılır liste seçeneklerini (virgülle ayırın), varsayılan değeri ve birimi buradan değiştirin. Alanın bağlı olduğu hücre sabittir (MAAŞ sayfası).'),
        h('div', { class: 'panel' }, ui.inputs.map((i) => h('div', { class: 'card', style: 'padding:12px 14px' },
          h('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:8px' }, h('b', null, i.label), h('span', { class: 'badge' }, MAAS + '!' + i.cell), h('span', { class: 'badge' }, i.type === 'select' ? 'liste' : 'sayı')),
          h('div', { class: 'kv two' },
            h('label', null, h('span', { class: 'small-l' }, 'Etiket'), txt(i.label, (v) => { i.label = v || i.label; touch(); })),
            i.type === 'select' ? h('label', null, h('span', { class: 'small-l' }, 'Seçenekler (virgülle)'), txt(i.options.join(', '), (v) => { const o = parseOpt(v); if (o.length) { i.options = o; if (!o.includes(i.default)) i.default = o[0]; if (!o.includes(S.wb.getRaw(MAAS, i.cell))) S.wb.setRaw(MAAS, i.cell, i.default); touch(); } }))
              : h('label', null, h('span', { class: 'small-l' }, 'Birim'), txt(i.unit || '', (v) => { i.unit = v; touch(); })),
            h('label', null, h('span', { class: 'small-l' }, 'Varsayılan'), txt(String(i.default), (v) => { const o = i.type === 'select' ? i.options.find((x) => String(x) === v.trim()) : parseNum(v); if (o !== undefined && !(typeof o === 'number' && isNaN(o))) { i.default = o; touch(); } else toast('Geçersiz varsayılan'); }))))))),
      h('div', { class: 'box card' }, h('h3', null, 'İş grubu → hesap sayfası'), h('p', { class: 's' }, 'Detaylı dökümde hangi sayfanın gösterileceğini belirler (her satıra GRUP=SAYFA). Asıl hesap yönlendirmesi MAAŞ sayfasındaki sonuç formüllerindedir (G17, C19, G19).'), gsArea),
      h('div', { class: 'box card' }, h('h3', null, '6 aylık dönem hesabı'), h('p', { class: 's' }, 'Dönem kaç aydan oluşsun ve hangi aylar ikramiyeli hesaplansın.'),
        h('div', { class: 'kv two' },
          h('label', null, h('span', { class: 'small-l' }, 'Ay sayısı (1–12)'), txt(String(ui.projection.months), (v) => { const n = parseInt(v, 10); if (n >= 1 && n <= 12) { ui.projection.months = n; touch(); } else toast('1–12 arası girin'); })),
          h('label', null, h('span', { class: 'small-l' }, 'İkramiyeli aylar (virgülle)'), txt(ui.projection.bonusMonths.join(', '), (v) => { const a = v.split(',').map((x) => parseInt(x.trim(), 10)).filter((x) => x >= 1 && x <= 12); ui.projection.bonusMonths = a; touch(); })))),
      h('div', { class: 'box card' }, h('h3', null, 'Uygulama metinleri'),
        h('div', { class: 'kv two' }, h('label', null, h('span', { class: 'small-l' }, 'Uygulama adı'), txt(ui.appName, (v) => { ui.appName = v || ui.appName; touch(); })),
          h('label', null, h('span', { class: 'small-l' }, 'Alt başlık'), txt(ui.tagline, (v) => { ui.tagline = v; touch(); }))),
        h('label', { style: 'display:block;margin-top:10px' }, h('span', { class: 'small-l' }, 'Sonuç altı uyarı notu'), txt(ui.note, (v) => { ui.note = v; touch(); }))));
  }

  /* --- yayınla & güvenlik --- */
  const fmtDate = (ms) => ms ? new Date(ms).toLocaleString('tr-TR') : '—';
  function downloadText(name, text, type) {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name }); document.body.append(a); a.click(); a.remove();
  }
  function publishPanel() {
    const msg = h('div', { class: 'msg' });
    const note = h('input', { type: 'text', maxlength: '200', placeholder: 'Değişiklik notu (isteğe bağlı) — ör. “Aralık zammı”', 'aria-label': 'Değişiklik notu', style: inputStyle.replace('48px', '44px') });
    const pub = h('button', { class: 'btn red', onclick: async () => {
      const out = exportCfg(S.cfg);
      if (!validateConfig(out)) { msg.className = 'msg err'; msg.textContent = 'Yapılandırma geçersiz; yayınlanamaz.'; return; }
      if (S.remoteRev > 0 && !isDirty()) { toast('Yayınlanacak değişiklik yok'); return; }
      if (S.baseRev !== S.remoteRev && !confirm('Siz düzenlerken yayında daha yeni bir sürüm (rev ' + S.remoteRev + ') oluşmuş. Üzerine yazılsın mı?')) return;
      if (!confirm('Değişiklikler HERKESE anında yayınlanacak. Devam edilsin mi?')) return;
      pub.disabled = true; msg.className = 'msg'; msg.textContent = 'Yayınlanıyor…';
      try {
        S.publishing = true; const rev = await BE.publish(out, S.remoteRev, note.value.trim());
        S.published = clone(out); S.pubJSON = JSON.stringify(exportCfg(out)); S.baseRev = rev; S.remoteRev = rev; store.del('netly.draft');
        msg.className = 'msg ok'; msg.textContent = 'Yayınlandı (rev ' + rev + '). Açık olan tüm cihazlar anında güncellenir.'; refreshAdminBadges(); loadHist();
      } catch (e) {
        msg.className = 'msg err';
        msg.textContent = (e && e.code === 'permission-denied') ? 'Yetki reddedildi: oturumunuz eski olabilir (çıkış yapıp 2. adımla tekrar girin) ya da aynı anda başka bir yayın yapılmış olabilir.' : 'Yayınlanamadı: ' + ((e && e.message) || e);
      } finally { S.publishing = false; pub.disabled = false; }
    } }, S.remoteRev > 0 ? 'Herkese yayınla (anında)' : 'İlk yayını yap');
    const histBox = h('div', { class: 'tbl' });
    function loadHist() {
      histBox.replaceChildren(h('p', { class: 's' }, 'Yükleniyor…'));
      BE.listHistory(20).then((list) => {
        if (!list.length) { histBox.replaceChildren(h('p', { class: 's' }, 'Henüz yayın geçmişi yok.')); return; }
        histBox.replaceChildren(...list.map((x) => h('div', { class: 'row', style: 'align-items:center;flex-wrap:wrap' },
          h('span', null, h('b', null, 'rev ' + x.rev), ' · ' + fmtDate(x.at) + (x.note ? ' · ' + x.note : ''), x.rev === S.remoteRev ? h('i', { class: 'tag' }, 'yayında') : null),
          h('span', { style: 'display:flex;gap:6px' },
            h('button', { class: 'btn sm', onclick: () => {
              try { const c = JSON.parse(x.payload); if (!validateConfig(c)) throw new Error('geçersiz'); setCfg(c); touch(); S.tab = 'publish'; renderAdmin(); toast('rev ' + x.rev + ' taslağa yüklendi; yayınlamak için “Herkese yayınla”'); }
              catch (e) { toast('Bu sürüm yüklenemedi'); }
            } }, 'Taslağa yükle'),
            x.rev === S.remoteRev ? null : h('button', { class: 'btn sm', style: 'color:var(--red);border-color:var(--red)', onclick: async () => {
              if (!confirm('rev ' + x.rev + ' kalıcı olarak silinsin mi? Geri alınamaz.')) return;
              try { await BE.deleteHistory(x.rev); toast('rev ' + x.rev + ' silindi'); loadHist(); }
              catch (e) { toast('Silinemedi (yetki: güncel kuralları yayınladınız mı?)'); }
            } }, 'Sil')))));
      }).catch(() => histBox.replaceChildren(h('p', { class: 'msg err' }, 'Geçmiş okunamadı (yetki veya ağ).')));
    }
    const file = h('input', { type: 'file', accept: '.json', class: 'sr', id: 'imp', onchange: async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { if (f.size > 900000) throw new Error('dosya çok büyük'); const c = JSON.parse(await f.text()); if (!validateConfig(c)) throw new Error('geçersiz yapılandırma'); setCfg(c); touch(); S.tab = 'publish'; renderAdmin(); toast('Yedek taslağa yüklendi'); }
      catch (err) { msg.className = 'msg err'; msg.textContent = 'İçe aktarılamadı: ' + err.message; }
    } });
    setTimeout(loadHist, 0);
    return h('div', { class: 'panel' },
      h('div', { class: 'box card' }, h('h3', null, 'Herkese yayınla'),
        h('p', { class: 's' }, 'Yaptığınız değişiklikler şimdilik yalnızca bu cihazda taslaktır. Yayınlayınca uygulamayı açık tutan herkes anında güncellenir. Her yayın, geri alınabilir bir sürüm olarak kaydedilir.'),
        note, h('div', { style: 'margin-top:10px;display:flex;gap:8px;flex-wrap:wrap' }, pub), msg),
      h('div', { class: 'box card' }, h('h3', null, 'Sürüm geçmişi'), h('p', { class: 's' }, 'Son 20 yayın. “Taslağa yükle” eski sürümü düzenleme alanına getirir; yayınlayana kadar kimseyi etkilemez. Yayındaki sürüm silinemez.'), histBox),
      h('div', { class: 'box card' }, h('h3', null, 'Yedek'),
        h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' },
          h('button', { class: 'btn', onclick: () => downloadText('netly-yedek.json', JSON.stringify(exportCfg(S.cfg), null, 1), 'application/json') }, 'Yedeği indir (JSON)'),
          h('label', { class: 'btn', for: 'imp' }, 'Yedek yükle'), file,
          h('button', { class: 'btn', onclick: () => { if (confirm('Taslak silinsin ve yayındaki sürüme dönülsün mü?')) { store.del('netly.draft'); adoptPublished(S.published, S.baseRev); renderAdmin(); toast('Yayındaki sürüme dönüldü'); } } }, 'Taslağı at'))));
  }
  function securityPanel() {
    const u = S.user || {}; const msg = h('div', { class: 'msg' });
    return h('div', { class: 'panel' },
      h('div', { class: 'box card' }, h('h3', null, 'Hesabınız'), h('p', { class: 's' }, u.email || ''),
        h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' },
          h('button', { class: 'btn', onclick: async () => { await BE.resetPassword(u.email); msg.className = 'msg ok'; msg.textContent = 'Şifre değiştirme e-postası gönderildi.'; } }, 'Şifre değiştirme e-postası gönder'), outBtn()), msg),
      h('div', { class: 'box card' }, h('h3', null, 'Güvenlik özeti'),
        h('ul', { class: 'steps' },
          h('li', null, 'Yazma yetkisi yalnızca sunucu kurallarında tanımlı yöneticiye aittir; arayüzü değiştirmek yetki vermez.'),
          h('li', null, 'Yönetici oturumu ' + BE.idleMinutes + ' dakika işlemsizlikte kapanır ve sekme kapanınca sona erer.'),
          h('li', null, 'Her yayın sürüm olarak saklanır (kim/ne zaman/not); eski sürümleri yalnızca siz silebilirsiniz.'),
          h('li', null, 'Formüller güvenli ayrıştırıcıyla çalışır; yapılandırma yüklenirken biçim ve boyut denetimi yapılır.'))));
  }

  /* ================= Başlangıç ve canlı güncelleme ================= */
  function route() {
    if (!S.cfg) return;
    if (location.hash === '#admin') { if (adminGranted()) renderAdmin(); else authView(); }
    else renderUser();
  }
  function adoptPublished(cfg, rev) { cfg = migrateConfig(clone(cfg)); S.published = cfg; S.pubJSON = JSON.stringify(exportCfg(cfg)); S.baseRev = rev; setCfg(clone(cfg)); }

  /* GitHub'daki config.js'in "dataVersion" değeri yayındakinden büyükse GitHub'daki yapı geçerli olur (yapı değişikliği için JSON yüklemeye gerek kalmaz). */
  let BUNDLED = null;
  const newerBundled = (cfg) => BUNDLED && validateConfig(BUNDLED) && (BUNDLED.dataVersion | 0) > ((cfg && cfg.dataVersion) | 0);
  function onRemote(cfg, meta) {
    if (!cfg) { S.remoteRev = 0; refreshAdminBadges(); return; }
    if (!validateConfig(cfg)) { console.warn('Geçersiz yapılandırma yok sayıldı'); return; }
    if (newerBundled(cfg)) cfg = clone(BUNDLED);
    if (meta.rev < S.remoteRev) return; // eski önbellek kaydı
    const prev = S.remoteRev; S.remoteRev = meta.rev;
    if (S.publishing) { store.set('netly.lastgood', { rev: meta.rev, cfg }); return; } // kendi yayınımız; durum yayın bitince güncellenir
    store.set('netly.lastgood', { rev: meta.rev, cfg });
    if (S.admin && isDirty()) { refreshAdminBadges(); if (meta.rev !== prev) toast('Yayında yeni bir sürüm var (rev ' + meta.rev + ')'); return; }
    const same = S.pubJSON === JSON.stringify(exportCfg(migrateConfig(clone(cfg))));
    const oldSig = JSON.stringify(S.cfg.ui);
    adoptPublished(cfg, meta.rev);
    if (same) { refreshAdminBadges(); return; }
    if (S.admin) store.del('netly.draft');
    const onAdmin = location.hash === '#admin' && adminGranted();
    if (onAdmin) renderAdmin();
    else if (oldSig !== JSON.stringify(S.cfg.ui)) renderUser();
    else updateResults();
    toast('Değerler güncellendi');
  }

  function onAuthChange(u) {
    S.user = u;
    const was = S.admin; S.admin = adminGranted();
    if (S.admin && !was) {
      const d = store.get('netly.draft');
      if (d && validateConfig(d)) setCfg(d); else adoptPublished(S.published, S.baseRev);
      armIdle();
    }
    if (!S.admin && was) { adoptPublished(S.published, S.baseRev); clearTimeout(idleT); }
    route();
  }

  /* ---- Uygulama güncellemesi: yeni sürüm hazır olunca bildirim; "Güncelle" ile yeniden başlar ---- */
  function setupUpdates() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    let reloading = false, shown = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloading || !hadController) return; reloading = true; location.reload(); });
    const offer = (w) => {
      if (shown || !w) return; shown = true;
      const bar = h('div', { class: 'upd', role: 'alert' }, h('span', null, 'Netly’nin yeni sürümü hazır.'),
        h('button', { class: 'btn pri sm', onclick: () => {
          if (S.admin && isDirty() && !confirm('Yayınlanmamış taslak değişiklikleriniz var; güncellemede kaybolabilir. Yine de güncellensin mi?')) return;
          bar.querySelector('button').disabled = true; bar.querySelector('button').textContent = 'Güncelleniyor…'; w.postMessage('SKIP_WAITING');
          setTimeout(() => { if (!reloading) location.reload(); }, 4000);
        } }, 'Güncelle'),
        h('button', { class: 'btn ghost sm', onclick: () => { bar.remove(); shown = false; snoozed = Date.now(); } }, 'Sonra'));
      document.body.appendChild(bar);
    };
    let snoozed = 0;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      const watch = (w) => { if (!w) return; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); }); };
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      const check = () => { if (Date.now() - snoozed < 60000) return; reg.update().then(() => { if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting); }).catch(() => { }); };
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      window.addEventListener('online', check);
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => { });
  }

  async function boot() {
    applyPrefs(loadPrefs()); let bundled = null;
    try { bundled = await loadConfig(); } catch (e) { /* yedek yok */ }
    BUNDLED = bundled;
    let last = store.get('netly.lastgood');
    if (last && validateConfig(last.cfg) && newerBundled(last.cfg)) last = { rev: last.rev, cfg: clone(bundled) };
    const start = (last && validateConfig(last.cfg)) ? last : (bundled && validateConfig(bundled) ? { cfg: bundled, rev: 0 } : null);
    if (!start) {
      $root.replaceChildren(h('div', { class: 'boot' }, h('p', null, 'Uygulama yüklenemedi.'), h('button', { class: 'btn pri', onclick: () => location.reload() }, 'Yeniden dene')));
      return;
    }
    S.remoteRev = start.rev;
    adoptPublished(start.cfg, start.rev);
    window.addEventListener('hashchange', route);
    route();
    setupUpdates();
    if (BE && BE.enabled) {
      BE.subscribeConfig(onRemote, (e) => console.warn('Canlı güncelleme hatası', e && e.code)).catch((e) => console.warn('Firebase başlatılamadı', e && e.message));
      BE.onAuth(onAuthChange).catch(() => { });
    }
  }
  boot();
})();
