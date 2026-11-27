/* Netly formül motoru — Excel/E-Tablo formüllerinin güvenli (eval kullanmayan) alt kümesi.
   Desteklenen: + - * / ^ & % , karşılaştırmalar, IF IFS AND OR NOT SUM MIN MAX ROUND ROUNDUP ROUNDDOWN
   ABS INT AVERAGE IFERROR ISBLANK ISNUMBER VLOOKUP, hücre/aralık ve sayfalar arası referanslar. */
(function (root) {
  'use strict';

  const E = (code) => ({ __err: code });
  const isErr = (v) => v !== null && typeof v === 'object' && '__err' in v;
  const ERRORS = ['#REF!', '#N/A', '#DIV/0!', '#VALUE!', '#NAME?', '#NUM!'];

  function colToNum(s) { let n = 0; for (const ch of s) n = n * 26 + (ch.charCodeAt(0) - 64); return n; }
  function numToCol(n) { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function splitAddr(a) { const m = /^\$?([A-Z]{1,3})\$?(\d+)$/.exec(a); return m ? { col: colToNum(m[1]), row: +m[2] } : null; }

  /* ---------------- Tokenizer ---------------- */
  const LETTER = 'A-Za-zÇĞİÖŞÜçğıöşü_';
  function tokenize(src) {
    const t = []; let i = 0; const n = src.length;
    while (i < n) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '"') {
        let j = i + 1, s = '';
        while (j < n) { if (src[j] === '"') { if (src[j + 1] === '"') { s += '"'; j += 2; continue; } break; } s += src[j++]; }
        if (j >= n) throw new Error('Tırnak kapatılmamış');
        t.push({ k: 'str', v: s }); i = j + 1; continue;
      }
      if (c === '#') {
        const m = /^#(REF!|N\/A|DIV\/0!|VALUE!|NAME\?|NUM!)/.exec(src.slice(i));
        if (!m) throw new Error('Geçersiz hata değeri');
        t.push({ k: 'err', v: m[0] }); i += m[0].length; continue;
      }
      let m;
      if ((m = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(src.slice(i)))) { t.push({ k: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      // Sayfa referansı: 'Ad'!A1  veya  Ad!A1
      if ((m = new RegExp("^(?:'((?:[^']|'')+)'|([" + LETTER + "][" + LETTER + "0-9.]*))!(\\$?[A-Z]{1,3}\\$?\\d+)").exec(src.slice(i)))) {
        t.push({ k: 'ref', sheet: (m[1] !== undefined ? m[1].replace(/''/g, "'") : m[2]), addr: m[3].replace(/\$/g, '') });
        i += m[0].length; continue;
      }
      if ((m = /^\$?[A-Z]{1,3}\$?\d+(?![A-Za-z0-9_(])/.exec(src.slice(i)))) { t.push({ k: 'ref', sheet: null, addr: m[0].replace(/\$/g, '') }); i += m[0].length; continue; }
      if ((m = new RegExp('^[' + LETTER + '][' + LETTER + '0-9.]*').exec(src.slice(i)))) {
        const name = m[0].toUpperCase();
        if (name === 'TRUE' || name === 'FALSE') t.push({ k: 'bool', v: name === 'TRUE' });
        else t.push({ k: 'fn', v: name });
        i += m[0].length; continue;
      }
      const two = src.substr(i, 2);
      if (two === '<>' || two === '<=' || two === '>=') { t.push({ k: 'op', v: two }); i += 2; continue; }
      if ('+-*/^&=<>(),;:%'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
      throw new Error('Tanınmayan karakter: ' + c);
    }
    return t;
  }

  /* ---------------- Parser ---------------- */
  function parse(src) {
    const toks = tokenize(src); let p = 0;
    const peek = () => toks[p]; const next = () => toks[p++];
    const isOp = (v) => peek() && peek().k === 'op' && peek().v === v;
    function expect(v) { if (!isOp(v)) throw new Error("'" + v + "' bekleniyordu"); p++; }

    function cmp() {
      let l = cat();
      while (peek() && peek().k === 'op' && ['=', '<>', '<', '>', '<=', '>='].includes(peek().v)) { const op = next().v; l = { t: 'bin', op, l, r: cat() }; }
      return l;
    }
    function cat() { let l = add(); while (isOp('&')) { next(); l = { t: 'bin', op: '&', l, r: add() }; } return l; }
    function add() { let l = mul(); while (isOp('+') || isOp('-')) { const op = next().v; l = { t: 'bin', op, l, r: mul() }; } return l; }
    function mul() { let l = pow(); while (isOp('*') || isOp('/')) { const op = next().v; l = { t: 'bin', op, l, r: pow() }; } return l; }
    function pow() { let l = unary(); while (isOp('^')) { next(); l = { t: 'bin', op: '^', l, r: unary() }; } return l; }
    function unary() {
      if (isOp('-')) { next(); return { t: 'neg', e: unary() }; }
      if (isOp('+')) { next(); return unary(); }
      let e = primary();
      while (isOp('%')) { next(); e = { t: 'pct', e }; }
      return e;
    }
    function primary() {
      const tk = next();
      if (!tk) throw new Error('Formül eksik bitti');
      if (tk.k === 'num') return { t: 'lit', v: tk.v };
      if (tk.k === 'str') return { t: 'lit', v: tk.v };
      if (tk.k === 'bool') return { t: 'lit', v: tk.v };
      if (tk.k === 'err') return { t: 'lit', v: E(tk.v) };
      if (tk.k === 'ref') {
        if (isOp(':')) {
          next(); const t2 = next();
          if (!t2 || t2.k !== 'ref') throw new Error('Aralık hatalı');
          return { t: 'range', sheet: tk.sheet, a: tk.addr, b: t2.addr };
        }
        return { t: 'ref', sheet: tk.sheet, addr: tk.addr };
      }
      if (tk.k === 'fn') {
        expect('('); const args = [];
        if (!isOp(')')) { for (;;) { args.push(cmp()); if (isOp(',') || isOp(';')) { next(); continue; } break; } }
        expect(')'); return { t: 'fn', name: tk.v, args };
      }
      if (tk.k === 'op' && tk.v === '(') { const e = cmp(); expect(')'); return e; }
      throw new Error('Beklenmeyen: ' + (tk.v !== undefined ? tk.v : tk.k));
    }
    const ast = cmp();
    if (p < toks.length) throw new Error('Formülün sonunda fazlalık var');
    return ast;
  }

  /* ---------------- Değer yardımcıları ---------------- */
  function toNum(v) {
    if (isErr(v)) return v;
    if (v === null || v === undefined || v === '') return 0;
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    if (typeof v === 'string') { const s = v.trim().replace(',', '.'); if (s !== '' && !isNaN(Number(s))) return Number(s); return E('#VALUE!'); }
    return E('#VALUE!');
  }
  function toBool(v) {
    if (isErr(v)) return v;
    if (v === null) return false;
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (typeof v === 'string') { const u = v.toUpperCase(); if (u === 'TRUE') return true; if (u === 'FALSE') return false; }
    return E('#VALUE!');
  }
  function toStr(v) { if (v === null || v === undefined) return ''; if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE'; return String(v); }
  function typeRank(v) { return typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2; }
  function compare(a, b) {
    if (a === null) a = (typeof b === 'string') ? '' : (typeof b === 'boolean' ? false : 0);
    if (b === null) b = (typeof a === 'string') ? '' : (typeof a === 'boolean' ? false : 0);
    const ra = typeRank(a), rb = typeRank(b);
    if (ra !== rb) return ra < rb ? -1 : 1;
    if (typeof a === 'string') { a = a.toLocaleLowerCase('tr'); b = b.toLocaleLowerCase('tr'); }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function roundHalfAway(x, d) { const f = Math.pow(10, d); const y = Math.abs(x) * f; const r = Math.round(+(y.toPrecision(15))); return Math.sign(x) * r / f; }

  /* ---------------- Çalışma kitabı ---------------- */
  class Workbook {
    constructor(sheets) { this.sheets = sheets || {}; this.cache = new Map(); this.astCache = new Map(); this.stack = new Set(); }
    clear() { this.cache.clear(); }
    setRaw(sheet, addr, raw) {
      if (!this.sheets[sheet]) this.sheets[sheet] = {};
      if (raw === null || raw === undefined || raw === '') delete this.sheets[sheet][addr]; else this.sheets[sheet][addr] = raw;
      this.astCache.delete(sheet + '!' + addr); this.clear();
    }
    getRaw(sheet, addr) { const s = this.sheets[sheet]; return s ? s[addr] : undefined; }
    hasSheet(n) { return Object.prototype.hasOwnProperty.call(this.sheets, n); }

    get(sheet, addr) {
      const key = sheet + '!' + addr;
      if (this.cache.has(key)) return this.cache.get(key);
      const raw = this.getRaw(sheet, addr);
      let val;
      if (raw === undefined || raw === null) val = null;
      else if (typeof raw === 'string' && raw[0] === '=' && raw.length > 1) {
        if (this.stack.has(key)) return E('#REF!'); // döngüsel
        this.stack.add(key);
        try {
          let ast = this.astCache.get(key);
          if (!ast) { ast = parse(raw.slice(1)); this.astCache.set(key, ast); }
          val = this.ev(ast, sheet);
          if (val === null) val = 0;
          if (Array.isArray(val)) val = E('#VALUE!');
        } catch (e) { val = E('#NAME?'); }
        finally { this.stack.delete(key); }
      } else val = raw;
      this.cache.set(key, val);
      return val;
    }

    rangeVals(sheet, a, b) {
      const A = splitAddr(a), B = splitAddr(b); const out = [];
      if (!A || !B) return out;
      for (let r = Math.min(A.row, B.row); r <= Math.max(A.row, B.row); r++)
        for (let c = Math.min(A.col, B.col); c <= Math.max(A.col, B.col); c++) out.push(this.get(sheet, numToCol(c) + r));
      return out;
    }

    ev(n, sheet) {
      switch (n.t) {
        case 'lit': return n.v;
        case 'ref': { const sh = n.sheet || sheet; if (!this.hasSheet(sh)) return E('#REF!'); return this.get(sh, n.addr); }
        case 'range': { const sh = n.sheet || sheet; if (!this.hasSheet(sh)) return E('#REF!'); return { __range: true, sheet: sh, a: n.a, b: n.b }; }
        case 'neg': { const v = toNum(this.sc(n.e, sheet)); return isErr(v) ? v : -v; }
        case 'pct': { const v = toNum(this.sc(n.e, sheet)); return isErr(v) ? v : v / 100; }
        case 'bin': return this.bin(n, sheet);
        case 'fn': return this.fn(n, sheet);
      }
      return E('#VALUE!');
    }
    sc(n, sheet) { const v = this.ev(n, sheet); if (v && v.__range) return E('#VALUE!'); return v; }

    bin(n, sheet) {
      const l = this.sc(n.l, sheet); if (isErr(l)) return l;
      const r = this.sc(n.r, sheet); if (isErr(r)) return r;
      switch (n.op) {
        case '=': return compare(l, r) === 0;
        case '<>': return compare(l, r) !== 0;
        case '<': return compare(l, r) < 0;
        case '>': return compare(l, r) > 0;
        case '<=': return compare(l, r) <= 0;
        case '>=': return compare(l, r) >= 0;
        case '&': return toStr(l) + toStr(r);
      }
      const a = toNum(l); if (isErr(a)) return a; const b = toNum(r); if (isErr(b)) return b;
      switch (n.op) {
        case '+': return a + b; case '-': return a - b; case '*': return a * b;
        case '/': return b === 0 ? E('#DIV/0!') : a / b;
        case '^': { const v = Math.pow(a, b); return isFinite(v) ? v : E('#NUM!'); }
      }
      return E('#VALUE!');
    }

    flat(args, sheet) { // sayısal toplama için: aralıktaki metinler yok sayılır
      const out = [];
      for (const a of args) {
        const v = this.ev(a, sheet);
        if (v && v.__range) { for (const x of this.rangeVals(v.sheet, v.a, v.b)) { if (isErr(x)) return x; if (typeof x === 'number') out.push(x); } }
        else { if (isErr(v)) return v; if (v === null) continue; const nn = toNum(v); if (isErr(nn)) return nn; out.push(nn); }
      }
      return out;
    }

    fn(n, sheet) {
      const a = n.args; const name = n.name;
      switch (name) {
        case 'IF': {
          if (a.length < 2) return E('#N/A');
          const c = toBool(this.sc(a[0], sheet)); if (isErr(c)) return c;
          if (c) return this.sc(a[1], sheet);
          return a.length > 2 ? this.sc(a[2], sheet) : false;
        }
        case 'IFS': {
          for (let i = 0; i + 1 < a.length; i += 2) { const c = toBool(this.sc(a[i], sheet)); if (isErr(c)) return c; if (c) return this.sc(a[i + 1], sheet); }
          return E('#N/A');
        }
        case 'IFERROR': { const v = this.sc(a[0], sheet); return isErr(v) ? this.sc(a[1], sheet) : v; }
        case 'AND': case 'OR': {
          let res = name === 'AND', any = false;
          for (const x of a) {
            const v = this.ev(x, sheet);
            const list = (v && v.__range) ? this.rangeVals(v.sheet, v.a, v.b).filter((q) => typeof q === 'boolean' || typeof q === 'number') : [v];
            for (const q of list) { const b = toBool(q); if (isErr(b)) return b; any = true; if (name === 'AND') res = res && b; else res = res || b; }
          }
          return any ? res : E('#VALUE!');
        }
        case 'NOT': { const b = toBool(this.sc(a[0], sheet)); return isErr(b) ? b : !b; }
        case 'SUM': { const f = this.flat(a, sheet); return isErr(f) ? f : f.reduce((s, x) => s + x, 0); }
        case 'MIN': { const f = this.flat(a, sheet); return isErr(f) ? f : (f.length ? Math.min(...f) : 0); }
        case 'MAX': { const f = this.flat(a, sheet); return isErr(f) ? f : (f.length ? Math.max(...f) : 0); }
        case 'AVERAGE': { const f = this.flat(a, sheet); return isErr(f) ? f : (f.length ? f.reduce((s, x) => s + x, 0) / f.length : E('#DIV/0!')); }
        case 'ABS': { const v = toNum(this.sc(a[0], sheet)); return isErr(v) ? v : Math.abs(v); }
        case 'INT': { const v = toNum(this.sc(a[0], sheet)); return isErr(v) ? v : Math.floor(v); }
        case 'ROUND': case 'ROUNDUP': case 'ROUNDDOWN': {
          const v = toNum(this.sc(a[0], sheet)); if (isErr(v)) return v;
          const d = a.length > 1 ? toNum(this.sc(a[1], sheet)) : 0; if (isErr(d)) return d;
          if (name === 'ROUND') return roundHalfAway(v, d);
          const f = Math.pow(10, d); const y = Math.abs(v) * f;
          return Math.sign(v) * (name === 'ROUNDUP' ? Math.ceil(+(y.toPrecision(15))) : Math.floor(+(y.toPrecision(15)))) / f;
        }
        case 'ISBLANK': { const x = a[0]; if (x.t === 'ref') { const sh = x.sheet || sheet; return this.getRaw(sh, x.addr) === undefined; } return false; }
        case 'ISNUMBER': { const v = this.sc(a[0], sheet); return typeof v === 'number'; }
        case 'VLOOKUP': {
          const key = this.sc(a[0], sheet); if (isErr(key)) return key;
          const rg = this.ev(a[1], sheet); if (!rg || !rg.__range) return E('#VALUE!');
          const idx = toNum(this.sc(a[2], sheet)); if (isErr(idx)) return idx;
          const exact = a.length > 3 ? (toBool(this.sc(a[3], sheet)) === false) : false;
          const A = splitAddr(rg.a), B = splitAddr(rg.b); let best = null;
          for (let r = Math.min(A.row, B.row); r <= Math.max(A.row, B.row); r++) {
            const k = this.get(rg.sheet, numToCol(Math.min(A.col, B.col)) + r);
            const cmpv = compare(k, key);
            if (cmpv === 0) { best = r; break; }
            if (!exact && cmpv < 0 && typeof k === typeof key) best = r;
          }
          if (best === null) return E('#N/A');
          return this.get(rg.sheet, numToCol(Math.min(A.col, B.col) + idx - 1) + best);
        }
      }
      return E('#NAME?');
    }
  }

  /* Formül sözdizimini doğrula (yönetici paneli için) */
  function validate(raw) {
    if (typeof raw !== 'string' || raw[0] !== '=') return null;
    try { parse(raw.slice(1)); return null; } catch (e) { return e.message; }
  }

  function formatValue(v) {
    if (isErr(v)) return v.__err;
    if (v === null || v === undefined) return '';
    if (typeof v === 'number') return Number.isInteger(v) ? String(v) : v.toLocaleString('tr-TR', { maximumFractionDigits: 4 });
    if (typeof v === 'boolean') return v ? 'DOĞRU' : 'YANLIŞ';
    return String(v);
  }

  root.NetlyEngine = { Workbook, validate, isErr, formatValue, colToNum, numToCol, splitAddr, parse };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.NetlyEngine;
})(typeof window !== 'undefined' ? window : globalThis);
