// Günün üç kelimesini (Türkçe, İngilizce, Almanca birer tane) seçer ve data/schedule.json dosyasına yazar.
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

const LANGS = ['tr', 'en', 'de'];
const byId = new Map(words.map((w) => [w.id, w]));
/** Eski kayıtlar tek id (metin), yenileri id dizisidir */
const idsOf = (v) => (Array.isArray(v) ? v : v ? [v] : []);

const key = todayKey();
const todayIds = idsOf(schedule[key]).filter((id) => byId.has(id));
const missing = LANGS.filter((l) => !todayIds.some((id) => byId.get(id).lang === l));
if (missing.length === 0) {
  console.log(`${key}: zaten seçilmiş, değişiklik yok.`);
  process.exit(0);
}

// Daha önce gösterilenler (eskiden yeniye)
const ordered = Object.keys(schedule)
  .filter((k) => k !== key)
  .sort()
  .flatMap((k) => idsOf(schedule[k]));

const picked = [...todayIds];
for (const lang of missing) {
  const all = words.filter((w) => w.lang === lang).map((w) => w.id);
  const shownOfLang = ordered.filter((id) => byId.get(id)?.lang === lang);
  const shown = new Set(shownOfLang);
  let pool = all.filter((id) => !shown.has(id));
  if (pool.length === 0) {
    // Yeni tur: o dilde en son gösterilenleri hemen tekrar etme
    const avoid = new Set(shownOfLang.slice(-Math.min(30, Math.floor(all.length / 2))));
    pool = all.filter((id) => !avoid.has(id));
  }
  if (pool.length) picked.push(pool[Math.floor(Math.random() * pool.length)]);
}

schedule[key] = LANGS.flatMap((l) => picked.filter((id) => byId.get(id).lang === l));
const sorted = Object.fromEntries(Object.keys(schedule).sort().map((k) => [k, schedule[k]]));
writeFileSync(schedPath, JSON.stringify(sorted, null, 2) + '\n');
console.log(`${key}: günün kelimeleri seçildi (${schedule[key].length} kelime).`);
