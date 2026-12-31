// Every scored question against the gang's documents, without a browser: the reference document must satisfy the question's own
// patterns, the outdated documents must trip the trap, and an out-of-scope question must have no patterns. Usage: node tests/facts.mjs
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), rd = f => fs.readFileSync(path.join(R, f), 'utf8');
const c = rd('js/constants.js'), RQ_SRC = c.slice(c.indexOf('const RQ='), c.indexOf('const BRIEF_PL')), lab = rd('js/lab-rag.js'), pick = n => lab.split('\n').filter(l => l.startsWith(n)).join('\n');
const { DOCS, RQ, rqBad, DOC_FILE, DOC_ORDER } = vm.runInNewContext(`${rd('js/docs.js')};${RQ_SRC};${pick('const RQ_OLD=')};${pick('const rqClauses=')};${pick('const rqBad=')};({DOCS,RQ,rqBad,DOC_FILE,DOC_ORDER})`);
let bad = 0; const fail = m => { bad++; console.log('  FAIL', m); }, arr = x => [].concat(x), stale = d => /^(ARCH|OLD|PROJ)-/.test(d.id), traps = { 0: 0, 1: 0 };
for (const d of DOCS) { if (d.p[0].length !== d.p[1].length) fail(`${d.id}: ${d.p[0].length} Polish and ${d.p[1].length} English paragraphs`); if (!DOC_FILE[d.id] || !DOC_ORDER.includes(d.id)) fail(`${d.id}: no file name or place in the folder`); }
for (const [i, r] of RQ.entries()) for (const li of [0, 1]) {
  const tag = `${i} ${li ? 'EN' : 'PL'} "${r.q[li]}"`; if (r.oos) { if (r.ok || r.doc) fail(tag + ' out of scope but scored'); continue; }
  const src = arr(r.doc).map(id => DOCS.find(d => d.id === id)); if (src.some(d => !d)) { fail(tag + ' names a missing document'); continue; }
  const ps = src.flatMap(d => d.p[li]);
  for (const x of arr(r.ok)) { const hit = ps.filter(p => x.test(p)); if (!hit.length) fail(`${tag}: ${x} not in ${r.doc}`); else if (arr(r.ok).length === 1 && hit.length && hit.every(p => rqBad(r, p))) fail(`${tag}: the right paragraph is marked as wrong`); }
  if (r.type === 'version') { if (DOCS.some(d => stale(d) && d.p[li].some(p => rqBad(r, p)))) traps[li]++; else fail(tag + ': no old document gives the wrong value'); }
}
console.log(bad ? `${bad} failed` : `ALL OK: ${RQ.length} questions, ${DOCS.length} documents, traps PL ${traps[0]} EN ${traps[1]}`); process.exit(bad ? 1 : 0);
