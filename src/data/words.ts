// Kelime verisi data/words.json dosyasındadır.
export type Lang = 'tr' | 'en' | 'de' | 'ota';

export interface JourneyStep {
  /** Dil adı, ör. "Arapça" */
  lang: string;
  /** Kelimenin o dildeki biçimi, ör. "قَهْوَة (qahwa)" */
  form: string;
  note: string;
}

export interface Word {
  id: string;
  word: string;
  lang: Lang;
  /** Aynı kavramın dört dildeki kelimeleri aynı değeri taşır; eski kelimelerde yoktur */
  concept?: string;
  /** Osmanlıca kelimenin Latin harfleriyle okunuşu */
  reading?: string;
  /** Kelime türü: isim, fiil, sıfat, zarf, ünlem */
  pos: string;
  /** Kelimenin Türkçe anlamı */
  meaning: string;
  /** Kelimenin dilden dile yolculuğu, eskiden yeniye */
  journey: JourneyStep[];
  /** "Peki X kelimesi nereden geliyor?" bölümü */
  origin: { form: string; lead?: string; explanations: string[] };
  /** İlginç bir ayrıntı */
  fact: string;
  /** "Yani ..." ile başlayan kısa özet */
  summary: string;
}

export const LANG_LABEL: Record<Lang, string> = {
  tr: 'Türkçe',
  en: 'İngilizce',
  de: 'Almanca',
  ota: 'Osmanlıca',
};

export const LANG_FLAG: Record<Lang, string> = {
  tr: '🇹🇷',
  en: '🇬🇧',
  de: '🇩🇪',
  ota: '📜',
};

import bundled from '../../data/words.json';

/** Uygulamayla birlikte gelen kelimeler. Yenileri depodan indirilir (bkz. src/lib/remote.ts). */
export const BUNDLED_WORDS = bundled as Word[];
