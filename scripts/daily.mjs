// Günün kelimesini seçer ve data/schedule.json dosyasına yazar.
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

const key = todayKey();
if (schedule[key] && words.some((w) => w.id === schedule[key])) {
  console.log(`${key}: zaten seçilmiş, değişiklik yok.`);
  process.exit(0);
}

const ordered = Object.keys(schedule)
  .sort()
  .map((k) => schedule[k]);
const shown = new Set(ordered);
let pool = words.map((w) => w.id).filter((id) => !shown.has(id));
if (pool.length === 0) {
  // Yeni tur: en son gösterilenleri hemen tekrar etme
  const avoid = new Set(ordered.slice(-Math.min(30, Math.floor(words.length / 2))));
  pool = words.map((w) => w.id).filter((id) => !avoid.has(id));
}

schedule[key] = pool[Math.floor(Math.random() * pool.length)];
const sorted = Object.fromEntries(Object.keys(schedule).sort().map((k) => [k, schedule[k]]));
writeFileSync(schedPath, JSON.stringify(sorted, null, 2) + '\n');
console.log(`${key}: günün kelimesi seçildi (${Object.keys(sorted).length}. gün, ${pool.length} aday).`);
