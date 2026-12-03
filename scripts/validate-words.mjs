// Kullanım: node scripts/validate-words.mjs
// data/words.json dosyasının yapısını denetler; hata varsa çıkış kodu 1 olur.
import { readFileSync } from 'node:fs';

const words = JSON.parse(readFileSync(new URL('../data/words.json', import.meta.url), 'utf8'));
const errors = [];
const ids = new Set();
const keys = new Set();
const count = { tr: 0, en: 0, de: 0 };
const posCount = {};

if (!Array.isArray(words)) errors.push('Kök öğe bir dizi olmalı');
words.forEach((w, i) => {
  const at = `#${i} (${w?.id ?? '?'})`;
  for (const f of ['id', 'word', 'lang', 'meaning', 'fact', 'summary']) {
    if (typeof w[f] !== 'string' || !w[f].trim()) errors.push(`${at}: "${f}" eksik`);
  }
  if (!['isim', 'fiil', 'sıfat', 'zarf', 'ünlem'].includes(w.pos)) errors.push(`${at}: "pos" isim/fiil/sıfat/zarf/ünlem olmalı`);
  const str = (x) => typeof x === 'string' && x.trim();
  if (!Array.isArray(w.journey) || w.journey.length < 2 || !w.journey.every((j) => j && str(j.lang) && str(j.form) && str(j.note)))
    errors.push(`${at}: "journey" en az 2 adımlı {lang, form, note} dizisi olmalı`);
  const o = w.origin;
  if (!o || !str(o.form) || !Array.isArray(o.explanations) || !o.explanations.length || !o.explanations.every(str))
    errors.push(`${at}: "origin" {form, explanations[]} eksik`);
  if (o && o.lead !== undefined && !str(o.lead)) errors.push(`${at}: "origin.lead" boş olamaz`);
  if (str(w.summary) && !w.summary.startsWith('Yani')) errors.push(`${at}: "summary" "Yani" ile başlamalı`);
  for (const f of ['path', 'story', 'root']) if (f in w) errors.push(`${at}: eski alan "${f}" kaldırılmalı`);
  if (!['tr', 'en', 'de'].includes(w.lang)) errors.push(`${at}: geçersiz dil "${w.lang}"`);
  else count[w.lang]++;
  posCount[w.pos] = (posCount[w.pos] || 0) + 1;
  if (w.id && !w.id.startsWith(`${w.lang}-`)) errors.push(`${at}: id "${w.lang}-" ile başlamalı`);
  if (ids.has(w.id)) errors.push(`${at}: tekrar eden id`);
  ids.add(w.id);
  const k = `${w.lang}:${String(w.word).toLocaleLowerCase('tr')}`;
  if (keys.has(k)) errors.push(`${at}: aynı kelime aynı dilde zaten var`);
  keys.add(k);
});

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${words.length} kelime (tr ${count.tr}, en ${count.en}, de ${count.de}) · ` +
  Object.entries(posCount).map(([k, v]) => `${k} ${v}`).join(', '));
