import AsyncStorage from '@react-native-async-storage/async-storage';
import { dateKey } from './daily';

export interface Settings {
  seed: number;
  startKey: string;
  enabled: boolean;
  hour: number;
  minute: number;
}

const KEY = 'koken:settings:v1';

export async function loadSettings(): Promise<Settings> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Settings;
  } catch {
    // bozuk veri: yeniden oluştur
  }
  const fresh: Settings = {
    seed: Math.floor(Math.random() * 2 ** 31),
    startKey: dateKey(new Date()),
    enabled: true,
    hour: 9,
    minute: 0,
  };
  await saveSettings(fresh);
  return fresh;
}

export async function saveSettings(s: Settings) {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}
