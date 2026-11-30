import { WORDS, Word } from '../data/words';

/** Yerel saate göre YYYY-MM-DD */
export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** İki yerel tarih arasındaki gün farkı (saat dilimi/yaz saati güvenli) */
export function daysBetween(fromKey: string, to: Date): number {
  const a = parseKey(fromKey);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((utcB - utcA) / 86_400_000);
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const orderCache = new Map<number, number[]>();

/** Her döngü için kelimelerin karıştırılmış (ama tekrarlanabilir) sırası */
function orderFor(seed: number, cycle: number): number[] {
  const key = seed * 1000 + cycle;
  const cached = orderCache.get(key);
  if (cached) return cached;
  const rand = mulberry32(seed ^ Math.imul(cycle + 1, 0x9e3779b1));
  const idx = WORDS.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  orderCache.set(key, idx);
  return idx;
}

/**
 * Belirli bir günün kelimesi. Tüm kelimeler bitmeden hiçbiri tekrar etmez;
 * liste bitince yeni bir rastgele sırayla baştan başlar.
 */
export function wordForDate(seed: number, startKey: string, date: Date): Word {
  const n = WORDS.length;
  const dayIndex = Math.max(0, daysBetween(startKey, date));
  const cycle = Math.floor(dayIndex / n);
  return WORDS[orderFor(seed, cycle)[dayIndex % n]];
}

/** Başlangıçtan bugüne kadar gösterilmiş günler (en yeni en üstte) */
export function history(seed: number, startKey: string, today: Date) {
  const total = Math.max(0, daysBetween(startKey, today));
  const items: { key: string; word: Word }[] = [];
  for (let i = total; i >= 0; i--) {
    const d = parseKey(startKey);
    d.setDate(d.getDate() + i);
    items.push({ key: dateKey(d), word: wordForDate(seed, startKey, d) });
  }
  return items;
}
