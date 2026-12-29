import { Platform, useColorScheme } from 'react-native';
import type { Lang } from './data/words';

const light = {
  bg: '#F6F1E7',
  card: '#FFFDF8',
  text: '#2B2420',
  muted: '#7A6E64',
  line: '#E4DACB',
  accent: '#A5462E',
  tabBg: '#FFFDF8',
};

const dark: typeof light = {
  bg: '#1A1714',
  card: '#24201C',
  text: '#F1E9DD',
  muted: '#A99D90',
  line: '#3A332C',
  accent: '#E08A6B',
  tabBg: '#211D19',
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

export const LANG_COLOR: Record<Lang, string> = {
  tr: '#C8423A',
  en: '#3B5BA9',
  de: '#C9971C',
  ota: '#0F766E',
};

export const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });
