import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';

import { BUNDLED_WORDS, Lang, LANG_FLAG, LANG_LABEL, Word } from './src/data/words';
import { buildPlan, dateKey, dayWords, history, Plan } from './src/lib/daily';
import { loadPlan, loadSettings, savePlan, saveSettings, Settings } from './src/lib/storage';
import { fetchRemoteWords, loadLocalWords, merge } from './src/lib/remote';
import {
  DAYS_AHEAD,
  ensurePermission,
  notificationsSupported,
  rescheduleAll,
  sendTestNotification,
} from './src/lib/notifications';
import { formatDate, WordView } from './src/components/WordView';
import { LANG_COLOR, serif, useTheme } from './src/theme';

type Tab = 'today' | 'archive' | 'settings';

export default function App() {
  return (
    <SafeAreaProvider>
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [words, setWords] = useState<Word[]>(BUNDLED_WORDS);
  const [plan, setPlan] = useState<Plan>({});
  const [tab, setTab] = useState<Tab>('today');
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>('tr');
  const [today, setToday] = useState(() => new Date());
  const [permission, setPermission] = useState<boolean | null>(null);
  const settingsRef = useRef<Settings | null>(null);
  settingsRef.current = settings;

  const byId = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);

  /** Planı güncelle, kaydet ve bildirimleri yeniden kur */
  const sync = useCallback(async (s: Settings, list: Word[]) => {
    const now = new Date();
    const next = buildPlan(list, await loadPlan(), now, DAYS_AHEAD);
    await savePlan(next);
    setWords(list);
    setPlan(next);
    setToday(now);
    const map = new Map(list.map((w) => [w.id, w]));
    if (s.enabled) {
      const ok = await ensurePermission();
      setPermission(ok);
      if (ok) await rescheduleAll(s, next, map);
    } else {
      await rescheduleAll(s, next, map); // hepsini iptal eder
    }
  }, []);

  /** Önce yerel kelimelerle hemen aç, sonra depodan yeni kelimeleri çek */
  const refresh = useCallback(
    async (s: Settings) => {
      const local = await loadLocalWords();
      await sync(s, local);
      const remote = await fetchRemoteWords();
      if (!remote) return;
      const merged = merge(BUNDLED_WORDS, remote);
      const localIds = new Set(local.map((w) => w.id));
      if (merged.some((w) => !localIds.has(w.id))) await sync(s, merged);
      else setWords(merged);
    },
    [sync],
  );

  // İlk açılış
  useEffect(() => {
    (async () => {
      const s = await loadSettings();
      setSettings(s);
      await refresh(s);
    })();
  }, [refresh]);

  // Uygulama öne geldiğinde: günü güncelle, yeni kelimeleri çek, bildirimleri ileri kaydır
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active' && settingsRef.current) refresh(settingsRef.current);
    });
    return () => sub.remove();
  }, [refresh]);

  // Bildirime dokunulunca o günün kelimesini aç
  const lastResponse = notificationsSupported ? Notifications.useLastNotificationResponse() : null;
  useEffect(() => {
    const key = lastResponse?.notification.request.content.data?.dateKey;
    if (typeof key === 'string') {
      setTab('today');
      setOpenKey(key === dateKey(new Date()) ? null : key);
    }
  }, [lastResponse]);

  const update = useCallback(
    async (patch: Partial<Settings>) => {
      if (!settings) return;
      const next = { ...settings, ...patch };
      setSettings(next);
      await saveSettings(next);
      await sync(next, words);
    },
    [settings, words, sync],
  );

  const todayKey = dateKey(today);
  const shownKey = openKey ?? todayKey;
  const shownWords = dayWords(plan, byId, shownKey);
  const shownWord = shownWords.find((w) => w.lang === lang) ?? shownWords[0];

  if (!settings || !shownWord) return <View style={{ flex: 1, backgroundColor: t.bg }} />;

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, paddingTop: insets.top }}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={[styles.brand, { color: t.accent }]}>Köken</Text>
        {tab === 'today' && openKey && (
          <Pressable onPress={() => setOpenKey(null)} hitSlop={10}>
            <Text style={{ color: t.accent, fontWeight: '600' }}>Bugüne dön</Text>
          </Pressable>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {tab === 'today' && shownWords.length > 1 && (
          <LangSwitch words={shownWords} active={shownWord} onSelect={setLang} />
        )}
        {tab === 'today' && <WordView word={shownWord} dateKey={shownKey} />}

        {tab === 'archive' && (
          <ArchiveList
            plan={plan}
            byId={byId}
            today={today}
            onOpen={(k, l) => {
              setOpenKey(k === todayKey ? null : k);
              setLang(l);
              setTab('today');
            }}
          />
        )}

        {tab === 'settings' && (
          <SettingsView
            settings={settings}
            permission={permission}
            update={update}
            todayWords={dayWords(plan, byId, todayKey)}
            wordCount={words.length}
          />
        )}
      </ScrollView>

      <View
        style={[
          styles.tabs,
          { backgroundColor: t.tabBg, borderTopColor: t.line, paddingBottom: Math.max(insets.bottom, 10) },
        ]}
      >
        {(
          [
            ['today', '✦', 'Bugün'],
            ['archive', '☰', 'Geçmiş'],
            ['settings', '⚙', 'Ayarlar'],
          ] as const
        ).map(([key, icon, label]) => {
          const active = tab === key;
          return (
            <Pressable
              key={key}
              style={styles.tab}
              onPress={() => {
                setTab(key);
                if (key === 'today') setOpenKey(null);
              }}
            >
              <Text style={[styles.tabIcon, { color: active ? t.accent : t.muted }]}>{icon}</Text>
              <Text style={[styles.tabLabel, { color: active ? t.accent : t.muted }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function ArchiveList({
  plan,
  byId,
  today,
  onOpen,
}: {
  plan: Plan;
  byId: Map<string, Word>;
  today: Date;
  onOpen: (key: string, lang: Lang) => void;
}) {
  const t = useTheme();
  const items = useMemo(() => history(plan, byId, today), [plan, byId, today]);

  return (
    <View>
      <Text style={[styles.h1, { color: t.text }]}>Geçmiş kelimeler</Text>
      <Text style={[styles.sub, { color: t.muted }]}>
        {new Set(items.map((i) => i.word.id)).size} / {byId.size} kelime keşfedildi
      </Text>
      {items.map(({ key, word }) => (
        <Pressable
          key={`${key}:${word.id}`}
          onPress={() => onOpen(key, word.lang)}
          style={({ pressed }) => [
            styles.row,
            { backgroundColor: t.card, borderColor: t.line, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <View style={[styles.rowBar, { backgroundColor: LANG_COLOR[word.lang] }]} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowWord, { color: t.text }]}>
              {word.word}
              {word.reading ? <Text style={[styles.rowReading, { color: t.muted }]}>  {word.reading}</Text> : null}
            </Text>
            <Text style={[styles.rowMeta, { color: t.muted }]}>
              {LANG_FLAG[word.lang]} {LANG_LABEL[word.lang]} · {formatDate(key)}
            </Text>
          </View>
          <Text style={{ color: t.muted, fontSize: 20 }}>›</Text>
        </Pressable>
      ))}
    </View>
  );
}

function SettingsView({
  settings,
  permission,
  update,
  todayWords,
  wordCount,
}: {
  settings: Settings;
  permission: boolean | null;
  update: (p: Partial<Settings>) => void;
  todayWords: Word[];
  wordCount: number;
}) {
  const t = useTheme();
  const pad = (n: number) => String(n).padStart(2, '0');
  const step = (delta: number) => {
    const total = (settings.hour * 60 + settings.minute + delta + 1440) % 1440;
    update({ hour: Math.floor(total / 60), minute: total % 60 });
  };

  return (
    <View>
      <Text style={[styles.h1, { color: t.text }]}>Ayarlar</Text>

      <View style={[styles.box, { backgroundColor: t.card, borderColor: t.line }]}>
        <View style={styles.between}>
          <Text style={[styles.label, { color: t.text }]}>Günlük bildirim</Text>
          <Switch
            value={settings.enabled}
            onValueChange={(v) => update({ enabled: v })}
            trackColor={{ true: t.accent }}
            thumbColor="#fff"
          />
        </View>

        <View style={[styles.divider, { backgroundColor: t.line }]} />

        <Text style={[styles.label, { color: t.text, marginBottom: 12 }]}>Bildirim saati</Text>
        <View style={styles.timeRow}>
          <StepBtn label="−" onPress={() => step(-15)} />
          <Text style={[styles.time, { color: t.text }]}>
            {pad(settings.hour)}:{pad(settings.minute)}
          </Text>
          <StepBtn label="+" onPress={() => step(15)} />
        </View>
      </View>

      {notificationsSupported && permission === false && (
        <Text style={[styles.warn, { color: t.accent }]}>
          Bildirim izni verilmedi. Telefonun Ayarlar → Köken → Bildirimler bölümünden izin verebilirsin.
        </Text>
      )}
      {!notificationsSupported && (
        <Text style={[styles.warn, { color: t.muted }]}>
          Bildirimler yalnızca iOS ve Android'de çalışır.
        </Text>
      )}

      {notificationsSupported && (
        <Pressable
          onPress={() => sendTestNotification(todayWords)}
          style={({ pressed }) => [styles.button, { backgroundColor: t.accent, opacity: pressed ? 0.8 : 1 }]}
        >
          <Text style={styles.buttonText}>Deneme bildirimi gönder (5 sn)</Text>
        </Pressable>
      )}

      <Text style={[styles.note, { color: t.muted }]}>
        Her gün bir kavram seçilir ve Türkçe, İngilizce, Almanca ve Osmanlıca kelimeleriyle birlikte
        gösterilir. Yeni kavram kalmazsa eski kelimelerden her dilden bir tane gelir. Kelime havuzu her
        hafta büyür ve uygulama yeni kelimeleri kendisi
        indirir (şu an {wordCount} kelime). Uygulamayı açtıkça önümüzdeki 60 günün bildirimleri
        yenilenir.
      </Text>
    </View>
  );
}

function LangSwitch({ words, active, onSelect }: { words: Word[]; active: Word; onSelect: (l: Lang) => void }) {
  const t = useTheme();
  return (
    <View style={[styles.langs, { backgroundColor: t.line }]} accessibilityRole="tablist">
      {words.map((w) => {
        const on = w === active;
        return (
          <Pressable
            key={w.id}
            onPress={() => onSelect(w.lang)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[styles.langBtn, on && { backgroundColor: t.card }]}
          >
            <Text
              numberOfLines={1}
              style={[styles.langText, { color: on ? LANG_COLOR[w.lang] : t.muted }]}
            >
              {LANG_FLAG[w.lang]} {LANG_LABEL[w.lang]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function StepBtn({ label, onPress }: { label: string; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.stepBtn, { borderColor: t.line, opacity: pressed ? 0.6 : 1 }]}
    >
      <Text style={{ color: t.text, fontSize: 24, lineHeight: 26 }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  brand: { fontFamily: serif, fontSize: 26, fontWeight: '700', fontStyle: 'italic' },
  scroll: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 40 },
  tabs: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 8 },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
  tabIcon: { fontSize: 20 },
  tabLabel: { fontSize: 12, fontWeight: '600' },
  h1: { fontFamily: serif, fontSize: 30, fontWeight: '700', marginBottom: 6 },
  sub: { fontSize: 14, marginBottom: 18 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  rowBar: { width: 4, alignSelf: 'stretch', borderRadius: 2 },
  rowWord: { fontFamily: serif, fontSize: 20, fontWeight: '700' },
  rowReading: { fontSize: 15, fontWeight: '400', fontStyle: 'italic' },
  rowMeta: { fontSize: 13, marginTop: 2, textTransform: 'capitalize' },
  box: { borderWidth: 1, borderRadius: 16, padding: 18, marginTop: 14, marginBottom: 16 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 16, fontWeight: '600' },
  divider: { height: 1, marginVertical: 16 },
  timeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24 },
  time: { fontSize: 40, fontWeight: '300', fontVariant: ['tabular-nums'], minWidth: 120, textAlign: 'center' },
  stepBtn: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  warn: { fontSize: 14, lineHeight: 20, marginBottom: 16 },
  button: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  note: { fontSize: 13, lineHeight: 19 },
  langs: { flexDirection: 'row', borderRadius: 14, padding: 4, gap: 4, marginBottom: 14 },
  langBtn: { flex: 1, borderRadius: 10, paddingVertical: 9, alignItems: 'center' },
  langText: { fontSize: 14, fontWeight: '600' },
});
