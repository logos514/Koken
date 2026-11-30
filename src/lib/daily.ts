import type { Word } from '../data/words';

/** Gün → kelime id eşlemesi. Geçmiş günler sabit kalır; gelecek günler yeniden planlanabilir. */
export type Plan = Record<string, string>;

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

export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Bugün ve önümüzdeki `daysAhead` gün için kelime planı yapar.
 * - Bugün ve öncesi değişmez (bugünün kelimesi zaten görülmüş/bildirilmiş olabilir).
 * - Yarından itibaren, henüz hiç gösterilmemiş kelimeler rastgele sırayla dağıtılır.
 *   Böylece depoya yeni kelime eklendiğinde hemen ertesi günlere karışır.
 * - Hiç gösterilmemiş kelime kalmazsa, son günlerde gösterilmeyenlerden yeni bir tur başlar.
 */
export function buildPlan(words: Word[], prev: Plan, today: Date, daysAhead: number): Plan {
  if (words.length === 0) return prev;
  const todayKey = dateKey(today);
  const ids = new Set(words.map((w) => w.id));

  const plan: Plan = {};
  for (const [k, id] of Object.entries(prev)) {
    if (k <= todayKey) plan[k] = id;
  }

  const shownOrdered = Object.keys(plan)
    .sort()
    .map((k) => plan[k]);
  const shown = new Set(shownOrdered);
  let pool = shuffle(words.map((w) => w.id).filter((id) => !shown.has(id)));
  const recent = [...shownOrdered];

  const nextId = (): string => {
    if (pool.length === 0) {
      // Yeni tur: en son gösterilen kelimeleri hemen tekrar etme
      const avoid = new Set(recent.slice(-Math.min(30, Math.floor(words.length / 2))));
      pool = shuffle(words.map((w) => w.id).filter((id) => !avoid.has(id)));
    }
    const id = pool.pop()!;
    recent.push(id);
    return id;
  };

  for (let i = 0; i <= daysAhead; i++) {
    const key = dateKey(addDays(today, i));
    if (i === 0 && plan[key] && ids.has(plan[key])) continue;
    plan[key] = nextId();
  }
  return plan;
}

/** Bugüne kadar gösterilmiş günler (en yeni en üstte) */
export function history(plan: Plan, byId: Map<string, Word>, today: Date) {
  const todayKey = dateKey(today);
  return Object.keys(plan)
    .filter((k) => k <= todayKey && byId.has(plan[k]))
    .sort()
    .reverse()
    .map((key) => ({ key, word: byId.get(plan[key])! }));
}
