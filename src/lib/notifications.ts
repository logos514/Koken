import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { LANG_FLAG, LANG_LABEL, Word } from '../data/words';
import { dateKey, Plan } from './daily';
import type { Settings } from './storage';

const CHANNEL_ID = 'daily-word';
/** iOS en fazla 64 bekleyen bildirime izin verir */
export const DAYS_AHEAD = 60;

export const notificationsSupported = Platform.OS !== 'web';

if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function ensurePermission(): Promise<boolean> {
  if (!notificationsSupported) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Günün kelimesi',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

function bodyFor(w: Word): string {
  return `${LANG_LABEL[w.lang]} · ${w.meaning} Kökenini öğrenmek için dokun.`;
}

/**
 * Plandaki her gün için o günün kelimesini içeren ayrı bir bildirim kurar.
 * Uygulama her açıldığında yeniden çağrılır, böylece pencere hep ileri kayar.
 */
export async function rescheduleAll(s: Settings, plan: Plan, byId: Map<string, Word>): Promise<number> {
  if (!notificationsSupported) return 0;
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!s.enabled) return 0;

  const now = new Date();
  let count = 0;
  for (let i = 0; i <= DAYS_AHEAD && count < 60; i++) {
    const fire = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, s.hour, s.minute, 0);
    if (fire.getTime() <= now.getTime() + 5_000) continue;
    const key = dateKey(fire);
    const w = byId.get(plan[key]);
    if (!w) continue;
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${LANG_FLAG[w.lang]} Günün kelimesi: ${w.word}`,
        body: bodyFor(w),
        data: { dateKey: key },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: fire,
        channelId: CHANNEL_ID,
      },
    });
    count++;
  }
  return count;
}

export async function sendTestNotification(w: Word) {
  if (!notificationsSupported) return;
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `${LANG_FLAG[w.lang]} Günün kelimesi: ${w.word}`,
      body: bodyFor(w),
      data: { dateKey: dateKey(new Date()) },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      channelId: CHANNEL_ID,
    },
  });
}
