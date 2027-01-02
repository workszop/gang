// i18n: every T('polish') in js/ has an English entry in i18n/en.js, no entry is unused, and the dictionary is fetched only for English readers.
// Usage: cd tests && node i18n.mjs
import { chromium } from 'playwright';
import * as acorn from 'acorn';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), I18N_PORT = +process.env.I18N_PORT || 8836;
let pass = 0, fail = 0;
const ok = (id, cond, detail = '') => { if (cond) { pass++; console.log('  PASS', id); } else { fail++; console.log('  FAIL', id, detail); } };

// ---- static: the keys used in js/ against the dictionary ----
const sandbox = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'i18n/en.js'), 'utf8'), sandbox);
const dict = sandbox.window.I18N_EN, used = new Set(), single = [];
const str = n => n.type === 'Literal' && typeof n.value === 'string' ? n.value : n.type === 'TemplateLiteral' && n.expressions.length === 0 ? n.quasis[0].value.cooked : null;
function walk(n, f) {
  if (!n || typeof n.type !== 'string') return;
  if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'T' && n.arguments.length === 1) {
    const k = str(n.arguments[0]); if (k !== null) { used.add(k); single.push(f + ': ' + k.slice(0, 50)); }
  }
  for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(c => walk(c, f)); else if (v && typeof v.type === 'string') walk(v, f); }
}
for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(x => x.endsWith('.js'))) walk(acorn.parse(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), { ecmaVersion: 'latest', sourceType: 'script' }), f);
const missing = [...used].filter(k => !(k in dict)), unused = Object.keys(dict).filter(k => !used.has(k)), empty = Object.entries(dict).filter(([, v]) => typeof v !== 'string' || !v.trim());
ok('every T(\'polish\') has an English entry', missing.length === 0, missing.slice(0, 5).join(' | '));
ok('no unused English entries', unused.length === 0, unused.slice(0, 5).join(' | '));
ok('no empty English entries', empty.length === 0, JSON.stringify(empty.slice(0, 3)));
ok('the dictionary is not trivially small', Object.keys(dict).length > 700, String(Object.keys(dict).length));

// ---- runtime: Polish readers never fetch it, English readers do ----
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(I18N_PORT, '127.0.0.1', r));
const browser = await chromium.launch().catch(e => { srv.close(); throw e; });
const APP = '/index.html?rooms=0';
async function open(init) {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 860 } }), p = await ctx.newPage(), reqs = [], errs = [];
  p.on('request', r => reqs.push(new URL(r.url()).pathname)); p.on('pageerror', e => errs.push(e.message));
  if (init) await p.addInitScript(init);
  await p.goto('http://127.0.0.1:' + I18N_PORT + APP + '#/home');
  await p.waitForFunction(() => document.documentElement.classList.contains('app-ready'), null, { timeout: 15000 });
  return { p, ctx, reqs, errs };
}
try {
  { const { p, ctx, reqs, errs } = await open();
    ok('Polish reader: i18n/en.js is not fetched', !reqs.includes('/i18n/en.js') && await p.evaluate(() => !window.I18N_EN));
    ok('Polish reader: the page is in Polish', (await p.textContent('#nav')).includes('Opis projektu'));
    await p.click('#langSeg button[data-l=en]');
    await p.waitForFunction(() => S.lang === 'en' && document.querySelector('#nav').textContent.includes('Brief'), null, { timeout: 8000 }).catch(() => {});
    ok('switching to English fetches the dictionary and renders English', reqs.includes('/i18n/en.js') && (await p.textContent('#nav')).includes('Brief') && !(await p.textContent('#nav')).includes('Opis projektu'));
    await p.click('#langSeg button[data-l=pl]');
    ok('switching back to Polish works', (await p.textContent('#nav')).includes('Opis projektu'));
    ok('no page errors (switching)', errs.length === 0, errs.join(' | ')); await ctx.close(); }
  { const { p, ctx, reqs, errs } = await open();
    await p.evaluate(() => { const cur = readStore() || {}; localStorage.setItem(STORE_KEY, JSON.stringify({ ...cur, lang: 'en' })); });
    reqs.length = 0; await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains('app-ready'), null, { timeout: 15000 });
    ok('English reader on reload: the dictionary is fetched before the first render, the page is English', reqs.includes('/i18n/en.js') && (await p.textContent('#nav')).includes('Brief'));
    ok('no page errors (English start)', errs.length === 0, errs.join(' | ')); await ctx.close(); }
  { const c2 = await browser.newContext(), q = await c2.newPage(); await q.goto('http://127.0.0.1:' + I18N_PORT + APP + '&i18n=all#/home'); await q.waitForFunction(() => document.documentElement.classList.contains('app-ready'));
    ok('?i18n=all loads the dictionary for everyone', await q.evaluate(() => !!window.I18N_EN && Object.keys(window.I18N_EN).length > 700)); await c2.close(); }
  { const c2 = await browser.newContext(), q = await c2.newPage(), errs = []; q.on('pageerror', e => errs.push(e.message));
    await q.goto('http://127.0.0.1:' + I18N_PORT + APP + '&demo=1#/home'); await q.waitForFunction(() => document.documentElement.classList.contains('app-ready'));
    const key = await q.evaluate(() => { const t = Object.values(S.teams)[0]; t.notes[3] = 'NASZA NOTATKA'; return DATA.compl.map(r => r.category + r.hazard).join(); });
    await q.click('#langSeg button[data-l=en]'); await q.waitForFunction(() => S.lang === 'en' && document.querySelector('#nav').textContent.includes('Brief'));
    const PL = '[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]', r = await q.evaluate(PL => { const re = new RegExp(PL), bad = o => JSON.stringify(o).match(new RegExp('[^"]*' + PL + '[^"]*', 'g')) || [];
      const T0 = structuredClone(Object.values(S.teams)); T0[0].notes[3] = ''; T0.forEach(t => { const c = t.lab.compl; for (const k in c) if (k === 'kw' || c[k] === SAFETY_KW) delete c[k]; }); // old keyword lists no page shows
      return { notes: [...DATA.compl.map(x => cmRaw(x)), ...CM_POOL.filter(x => x.trap !== 'lang').map(x => x.raw), ...CM_NEW().map(x => x[1])].filter(x => re.test(x)),
        trap: re.test(CM_POOL.find(x => x.trap === 'lang').raw), labels: DATA.compl.map(r => r.category + r.hazard).join(), left: [...DATA.compl.map(cmRaw), ...CM_POOL.map(x => x.raw)].reduce((n, s) => n + cmPiiLeft(cmAnon(s, { name: 1, phone: 1, mail: 1, addr: 1 })), 0),
        pii: DATA.compl.filter(x => cmPiiLeft(cmRaw(x)) < 2).length, names: CM_POOL.filter(x => x.raw && x.trap !== 'spam' && !/\[PERSON\]/.test(cmAnon(x.raw, { name: 1 }))).length,
        folders: [...CM_FOLDERS, ...DATA_FOLDERS, ...VIS_FOLDERS, ...PD_FOLDERS_ALL()].map(g => gpath(g.path)).filter(x => re.test(x)),
        files: [...CM_FOLDERS.flatMap(g => g.f.map(cmFileName)), ...[...DATA_FOLDERS, ...VIS_FOLDERS, ...PD_FOLDERS_ALL()].flatMap(g => g.f.map(x => fname(dfName(x))))].filter(x => re.test(x)),
        teams: bad(T0), kept: Object.values(S.teams)[0].notes[3], lang: Object.values(S.teams).flatMap(t => t.log.map(l => l.cfg.lang)).filter(Boolean).join() }; }, PL);
    ok('English: every note is in English, except the foreign-language trap (Polish)', !r.notes.length && r.trap, r.notes.slice(0, 2).join(' | '));
    ok('English: the notes keep their categories and hazards', r.labels === key);
    ok('English: the four masking rules catch every name, phone, e-mail and address', r.left === 0 && r.pii === 0 && r.names === 0, JSON.stringify([r.left, r.pii, r.names]));
    ok('English: folder and file names are in English', !r.folders.length && !r.files.length, [...r.folders, ...r.files].slice(0, 4).join(' | '));
    ok('English: the sample teams are in English, what the presenter typed stays', !r.teams.length && r.kept === 'NASZA NOTATKA' && !/pl/.test(r.lang), r.teams.slice(0, 3).join(' | ') + ' ' + r.lang);
    await q.click('#langSeg button[data-l=pl]'); await q.waitForTimeout(300);
    ok('back to Polish: the sample teams are in Polish again', await q.evaluate(() => Object.values(S.teams).every(t => /prezentacja/.test(t.name))) && !errs.length, errs.join(' | ')); await c2.close(); }
} finally { await browser.close(); srv.close(); }
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
