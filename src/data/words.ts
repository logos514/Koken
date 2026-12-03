// Kelime verisi data/words.json dosyasındadır.
export type Lang = 'tr' | 'en' | 'de';

export interface Word {
  id: string;
  word: string;
  lang: Lang;
  /** Kelimenin Türkçe anlamı */
  meaning: string;
  /** Kelimenin dilden dile yolculuğu, eskiden yeniye */
  path: string[];
  /** Kökenin hikâyesi */
  story: string;
  /** Kelime türü: isim, fiil, sıfat, zarf, ünlem */
  pos?: string;
  /** Bilinen en eski kök */
  root?: { form: string; lang: string; meaning: string; note: string };
}

export const LANG_LABEL: Record<Lang, string> = {
  tr: 'Türkçe',
  en: 'İngilizce',
  de: 'Almanca',
};

export const LANG_FLAG: Record<Lang, string> = {
  tr: '🇹🇷',
  en: '🇬🇧',
  de: '🇩🇪',
};

import bundled from '../../data/words.json';

/** Uygulamayla birlikte gelen kelimeler. Yenileri depodan indirilir (bkz. src/lib/remote.ts). */
export const BUNDLED_WORDS = bundled as Word[];
