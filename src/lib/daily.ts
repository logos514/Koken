import type { Lang, Word } from '../data/words';

/**
 * Gün → o günün kelime id'leri (Türkçe, İngilizce, Almanca birer tane).
 * Geçmiş günler sabit kalır; gelecek günler yeniden planlanabilir.
 */
export type Plan = Record<string, string[]>;

export const LANGS: Lang[] = ['tr', 'en', 'de'];

/** Eski sürümde her güne tek id (metin) yazılıyordu */
export function idsOf(v: string | string[] | undefined): string[] {
  return Array.isArray(v) ? v : v ? [v] : [];
}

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
 * Bugün ve önümüzdeki `daysAhead` gün için kelime planı yapar; her güne her dilden bir kelime.
 * - Bugün ve öncesi değişmez (bugünün kelimeleri zaten görülmüş/bildirilmiş olabilir);
 *   yalnızca bugün eksik kalan dil tamamlanır.
 * - Yarından itibaren, her dilde henüz hiç gösterilmemiş kelimeler rastgele sırayla dağıtılır.
 *   Böylece depoya yeni kelime eklendiğinde hemen ertesi günlere karışır.
 * - Bir dilde gösterilmemiş kelime kalmazsa, o dilde son günlerde gösterilmeyenlerden yeni bir tur başlar.
 */
export function buildPlan(words: Word[], prev: Record<string, string | string[]>, today: Date, daysAhead: number): Plan {
  const todayKey = dateKey(today);
  const byId = new Map(words.map((w) => [w.id, w]));

  const plan: Plan = {};
  for (const [k, v] of Object.entries(prev)) {
    // Bilinmeyen id'ler de korunur: kelime listesi henüz indirilmemiş olabilir
    if (k <= todayKey) plan[k] = idsOf(v);
  }
  if (words.length === 0) return plan;

  const shownOrdered = Object.keys(plan)
    .sort()
    .flatMap((k) => plan[k]);

  const pickers = Object.fromEntries(
    LANGS.map((lang) => {
      const all = words.filter((w) => w.lang === lang).map((w) => w.id);
      const recent = shownOrdered.filter((id) => byId.get(id)?.lang === lang);
      const shown = new Set(recent);
      let pool = shuffle(all.filter((id) => !shown.has(id)));
      const next = (): string | undefined => {
        if (pool.length === 0) {
          // Yeni tur: en son gösterilen kelimeleri hemen tekrar etme
          const avoid = new Set(recent.slice(-Math.min(30, Math.floor(all.length / 2))));
          pool = shuffle(all.filter((id) => !avoid.has(id)));
        }
        const id = pool.pop();
        if (id) recent.push(id);
        return id;
      };
      return [lang, next];
    }),
  ) as Record<Lang, () => string | undefined>;

  for (let i = 0; i <= daysAhead; i++) {
    const key = dateKey(addDays(today, i));
    const ids = i === 0 ? [...(plan[key] ?? [])] : [];
    for (const lang of LANGS) {
      if (ids.length >= LANGS.length) break;
      if (ids.some((id) => byId.get(id)?.lang === lang)) continue;
      const id = pickers[lang]();
      if (id) ids.push(id);
    }
    const rank = (id: string) => {
      const lang = byId.get(id)?.lang;
      return lang ? LANGS.indexOf(lang) : LANGS.length;
    };
    plan[key] = ids.sort((a, b) => rank(a) - rank(b));
  }
  return plan;
}

/** Bir günün kelimeleri (TR, EN, DE sırasıyla) */
export function dayWords(plan: Plan, byId: Map<string, Word>, key: string): Word[] {
  return idsOf(plan[key])
    .map((id) => byId.get(id))
    .filter((w): w is Word => !!w);
}

/** Bugüne kadar gösterilmiş kelimeler (en yeni gün en üstte) */
export function history(plan: Plan, byId: Map<string, Word>, today: Date) {
  const todayKey = dateKey(today);
  return Object.keys(plan)
    .filter((k) => k <= todayKey)
    .sort()
    .reverse()
    .flatMap((key) => dayWords(plan, byId, key).map((word) => ({ key, word })));
}
