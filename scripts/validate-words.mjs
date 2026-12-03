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
  for (const f of ['id', 'word', 'lang', 'meaning', 'story']) {
    if (typeof w[f] !== 'string' || !w[f].trim()) errors.push(`${at}: "${f}" eksik`);
  }
  if (!['isim', 'fiil', 'sıfat', 'zarf', 'ünlem'].includes(w.pos)) errors.push(`${at}: "pos" isim/fiil/sıfat/zarf/ünlem olmalı`);
  const r = w.root;
  if (!r || ['form', 'lang', 'meaning', 'note'].some((f) => typeof r[f] !== 'string' || !r[f].trim()))
    errors.push(`${at}: "root" {form, lang, meaning, note} alanları eksik`);
  if (!['tr', 'en', 'de'].includes(w.lang)) errors.push(`${at}: geçersiz dil "${w.lang}"`);
  else count[w.lang]++;
  posCount[w.pos] = (posCount[w.pos] || 0) + 1;
  if (!Array.isArray(w.path) || w.path.length < 2 || !w.path.every((p) => typeof p === 'string' && p.trim()))
    errors.push(`${at}: "path" en az 2 adımlı metin dizisi olmalı`);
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
