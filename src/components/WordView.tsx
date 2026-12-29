import { StyleSheet, Text, View } from 'react-native';
import { LANG_FLAG, LANG_LABEL, Word } from '../data/words';
import { LANG_COLOR, serif, useTheme } from '../theme';
import { parseKey } from '../lib/daily';

export function formatDate(key: string) {
  return parseKey(key).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
}

const COUNT = ['', 'Bir', 'İki', 'Üç', 'Dört', 'Beş'];

function originLead(word: Word) {
  const n = word.origin.explanations.length;
  return word.origin.lead ?? (n === 1 ? 'Kabul gören açıklama şöyle:' : `${COUNT[n] ?? n} temel etimolojik açıklama var:`);
}

export function WordView({ word, dateKey }: { word: Word; dateKey: string }) {
  const t = useTheme();
  const c = LANG_COLOR[word.lang];

  return (
    <View>
      <Text style={[styles.date, { color: t.muted }]}>{formatDate(dateKey)}</Text>

      <View style={[styles.card, { backgroundColor: t.card, borderColor: t.line }]}>
        <View style={[styles.chip, { backgroundColor: c + '22' }]}>
          <Text style={[styles.chipText, { color: c }]}>
            {LANG_FLAG[word.lang]}  {LANG_LABEL[word.lang]}
            {word.pos ? ` · ${word.pos}` : ''}
          </Text>
        </View>
        <Text
          style={[styles.word, { color: t.text }, word.lang === 'ota' && styles.wordRtl]}
          accessibilityLanguage={word.lang === 'ota' ? 'ota' : undefined}
        >
          {word.word}
        </Text>
        {word.reading ? <Text style={[styles.reading, { color: t.muted }]}>{word.reading}</Text> : null}
        <Text style={[styles.meaning, { color: t.muted }]}>{word.meaning}</Text>
      </View>

      <Text style={[styles.section, { color: t.muted }]}>KELİMENİN YOLCULUĞU</Text>
      <Text style={[styles.lead, { color: t.muted }]}>Kelimenin yolculuğu kabaca şöyledir:</Text>
      <View style={styles.path}>
        {word.journey.map((step, i) => {
          const last = i === word.journey.length - 1;
          return (
            <View key={i} style={styles.stepRow}>
              <View style={styles.rail}>
                <View style={[styles.dot, { borderColor: c, backgroundColor: last ? c : t.bg }]} />
                {!last && <View style={[styles.railLine, { backgroundColor: t.line }]} />}
              </View>
              <View style={styles.stepBody}>
                <Text style={[styles.stepHead, { color: t.text }]}>
                  <Text style={styles.bold}>{step.lang}</Text> – <Text style={[styles.bold, { color: c }]}>{step.form}</Text>
                </Text>
                <Text style={[styles.stepText, { color: last ? t.text : t.muted }]}>{step.note}</Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={[styles.rootBox, { backgroundColor: t.card, borderColor: t.line, borderLeftColor: c }]}>
        <Text style={[styles.question, { color: t.text }]}>
          Peki <Text style={{ color: c }}>{word.origin.form}</Text> kelimesi nereden geliyor?
        </Text>
        <Text style={[styles.lead, { color: t.muted }]}>{originLead(word)}</Text>
        {word.origin.explanations.map((e, i) => (
          <View key={i} style={styles.explRow}>
            <Text style={[styles.explNum, { backgroundColor: c }]}>{i + 1}</Text>
            <Text style={[styles.explText, { color: t.text }]}>{e}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.section, { color: t.muted }]}>İLGİNÇ BİR AYRINTI</Text>
      <Text style={[styles.story, { color: t.text }]}>{word.fact}</Text>

      <Text style={[styles.summary, { color: t.text, borderLeftColor: c }]}>{word.summary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  date: { fontSize: 14, marginBottom: 12, textTransform: 'capitalize' },
  card: { borderWidth: 1, borderRadius: 20, padding: 24, marginBottom: 28 },
  chip: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, marginBottom: 16 },
  chipText: { fontSize: 13, fontWeight: '600' },
  word: { fontFamily: serif, fontSize: 44, fontWeight: '700', marginBottom: 8 },
  meaning: { fontSize: 16, lineHeight: 23 },
  wordRtl: { writingDirection: 'rtl', textAlign: 'left', lineHeight: 64 },
  reading: { fontSize: 18, fontStyle: 'italic', marginTop: -4, marginBottom: 8 },
  section: { fontSize: 12, fontWeight: '700', letterSpacing: 1.4, marginBottom: 12 },
  path: { marginBottom: 28 },
  stepRow: { flexDirection: 'row', minHeight: 36 },
  rail: { width: 24, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, marginTop: 4 },
  railLine: { width: 2, flex: 1, marginVertical: 2 },
  stepText: { fontSize: 15, lineHeight: 21 },
  bold: { fontWeight: '700' },
  story: { fontFamily: serif, fontSize: 18, lineHeight: 29 },
  rootBox: { borderWidth: 1, borderLeftWidth: 4, borderRadius: 16, padding: 18, marginBottom: 28 },
  lead: { fontSize: 15, lineHeight: 22, marginBottom: 14 },
  stepBody: { flex: 1, paddingBottom: 14, paddingLeft: 6 },
  stepHead: { fontSize: 16, lineHeight: 22, marginBottom: 2 },
  question: { fontSize: 21, fontWeight: '800', lineHeight: 27, marginBottom: 10 },
  explRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  explNum: { width: 24, height: 24, borderRadius: 12, overflow: 'hidden', textAlign: 'center', lineHeight: 24, color: '#fff', fontWeight: '800', fontSize: 13 },
  explText: { flex: 1, fontSize: 16, lineHeight: 24 },
  summary: { fontSize: 18, fontWeight: '700', lineHeight: 26, borderLeftWidth: 3, paddingLeft: 14, marginTop: 24 },
});
