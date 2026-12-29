import { BUNDLED_WORDS, Lang, Word } from '../data/words';
import { loadCachedWords, saveCachedWords } from './storage';

/** Kelime listesinin güncel hâli; depoya her yeni kelime eklendiğinde burası değişir. */
export const WORDS_URL = 'https://raw.githubusercontent.com/logos514/koken/main/data/words.json';

const LANGS: Lang[] = ['tr', 'en', 'de', 'ota'];

function isWord(x: unknown): x is Word {
  const w = x as Word;
  return (
    !!w &&
    typeof w.id === 'string' &&
    typeof w.word === 'string' &&
    LANGS.includes(w.lang) &&
    typeof w.meaning === 'string' &&
    typeof w.fact === 'string' &&
    typeof w.summary === 'string' &&
    Array.isArray(w.journey) &&
    w.journey.every((j) => !!j && typeof j.lang === 'string' && typeof j.form === 'string' && typeof j.note === 'string') &&
    !!w.origin &&
    typeof w.origin.form === 'string' &&
    Array.isArray(w.origin.explanations)
  );
}

/** Gömülü + önbellekteki kelimeleri birleştirir (aynı id'de indirilen sürüm kazanır). */
export function merge(...lists: Word[][]): Word[] {
  const map = new Map<string, Word>();
  // Eski biçimde önbelleğe alınmış kayıtlar atlanır
  for (const list of lists) for (const w of list) if (isWord(w)) map.set(w.id, w);
  return [...map.values()];
}

export async function loadLocalWords(): Promise<Word[]> {
  return merge(BUNDLED_WORDS, await loadCachedWords());
}

/** Depodan güncel listeyi indirir. Hata olursa null döner; uygulama çevrimdışı da çalışır. */
export async function fetchRemoteWords(): Promise<Word[] | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${WORDS_URL}?t=${Date.now()}`, { signal: ctrl.signal });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return null;
    const words = data.filter(isWord);
    if (words.length === 0) return null;
    await saveCachedWords(words);
    return words;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
