import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Word } from '../data/words';
import type { Plan } from './daily';

export interface Settings {
  enabled: boolean;
  hour: number;
  minute: number;
}

const SETTINGS_KEY = 'koken:settings:v2';
const PLAN_KEY = 'koken:plan:v2';
const WORDS_KEY = 'koken:remoteWords:v1';

async function getJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function loadSettings(): Promise<Settings> {
  return (await getJSON<Settings>(SETTINGS_KEY)) ?? { enabled: true, hour: 9, minute: 0 };
}

export const saveSettings = (s: Settings) => AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(s));

/** Eski sürümden kalan planlarda bir gün tek id (metin) olabilir; buildPlan bunu dönüştürür. */
export const loadPlan = async () => (await getJSON<Record<string, string | string[]>>(PLAN_KEY)) ?? {};
export const savePlan = (p: Plan) => AsyncStorage.setItem(PLAN_KEY, JSON.stringify(p));

export const loadCachedWords = async () => (await getJSON<Word[]>(WORDS_KEY)) ?? [];
export const saveCachedWords = (w: Word[]) => AsyncStorage.setItem(WORDS_KEY, JSON.stringify(w));
