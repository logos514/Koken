// Günün kelimelerini seçer ve data/schedule.json dosyasına yazar.
// Önce henüz gösterilmemiş bir kavram (Türkçe, İngilizce, Almanca, Osmanlıca);
// kavram kalmazsa yedek olarak eski kelimelerden her dilden bir tane.
// Kullanım: node scripts/daily.mjs
// Sürprizi korumak için seçilen kelime ekrana yazdırılmaz
// (GitHub Actions kayıtları herkese açıktır).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const root = new URL('../data/', import.meta.url);
const words = JSON.parse(readFileSync(new URL('words.json', root), 'utf8'));
const schedPath = new URL('schedule.json', root);
const schedule = existsSync(schedPath) ? JSON.parse(readFileSync(schedPath, 'utf8')) : {};

/** Türkiye saatine göre YYYY-MM-DD */
export function todayKey(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

const LANGS = ['tr', 'en', 'de', 'ota'];
const OLD_LANGS = ['tr', 'en', 'de'];
const byId = new Map(words.map((w) => [w.id, w]));
/** Eski kayıtlar tek id (metin), yenileri id dizisidir */
const idsOf = (v) => (Array.isArray(v) ? v : v ? [v] : []);
const byLang = (ids) => LANGS.flatMap((l) => ids.filter((id) => byId.get(id)?.lang === l));

const key = todayKey();
if (idsOf(schedule[key]).some((id) => byId.has(id))) {
  console.log(`${key}: zaten seçilmiş, değişiklik yok.`);
  process.exit(0);
}

// Daha önce gösterilenler (eskiden yeniye)
const ordered = Object.keys(schedule)
  .filter((k) => k !== key)
  .sort()
  .flatMap((k) => idsOf(schedule[k]));
const shown = new Set(ordered);

// 1) Önce henüz gösterilmemiş bir kavram: aynı kavramın dört dildeki kelimeleri birlikte gelir
const groups = new Map();
for (const w of words) {
  if (!w.concept) continue;
  if (!groups.has(w.concept)) groups.set(w.concept, []);
  groups.get(w.concept).push(w.id);
}
const fresh = [...groups.values()].filter((ids) => !ids.some((id) => shown.has(id)));

let picked = [];
let kind;
if (fresh.length) {
  picked = fresh[Math.floor(Math.random() * fresh.length)];
  kind = 'kavram';
} else {
  // 2) Yedek: kavramsız eski kelimelerden her dilden bir tane
  kind = 'yedek';
  for (const lang of OLD_LANGS) {
    const all = words.filter((w) => w.lang === lang && !w.concept).map((w) => w.id);
    const shownOfLang = ordered.filter((id) => all.includes(id));
    const seen = new Set(shownOfLang);
    let pool = all.filter((id) => !seen.has(id));
    if (pool.length === 0) {
      // Yeni tur: o dilde en son gösterilenleri hemen tekrar etme
      const n = Math.min(30, Math.floor(all.length / 2));
      const avoid = new Set(n ? shownOfLang.slice(-n) : []);
      pool = all.filter((id) => !avoid.has(id));
    }
    if (pool.length) picked.push(pool[Math.floor(Math.random() * pool.length)]);
  }
}

if (picked.length === 0) {
  console.error(`${key}: seçilecek kelime yok.`);
  process.exit(1);
}
schedule[key] = byLang(picked);
const sorted = Object.fromEntries(Object.keys(schedule).sort().map((k) => [k, schedule[k]]));
writeFileSync(schedPath, JSON.stringify(sorted, null, 2) + '\n');
console.log(`${key}: günün kelimeleri seçildi (${kind}, ${schedule[key].length} kelime).`);
