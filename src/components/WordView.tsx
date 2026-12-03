import { StyleSheet, Text, View } from 'react-native';
import { LANG_FLAG, LANG_LABEL, Word } from '../data/words';
import { LANG_COLOR, serif, useTheme } from '../theme';
import { parseKey } from '../lib/daily';

export function formatDate(key: string) {
  return parseKey(key).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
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
        <Text style={[styles.word, { color: t.text }]}>{word.word}</Text>
        <Text style={[styles.meaning, { color: t.muted }]}>{word.meaning}</Text>
      </View>

      {word.root && (
        <View style={[styles.rootBox, { backgroundColor: t.card, borderColor: t.line, borderLeftColor: c }]}>
          <Text style={[styles.section, { color: t.muted }]}>İLK KÖKÜ</Text>
          <Text style={[styles.rootForm, { color: c }]}>{word.root.form}</Text>
          <Text style={[styles.rootLang, { color: t.muted }]}>{word.root.lang}</Text>
          <Text style={[styles.rootMeaning, { color: t.text }]}>Anlamı: {word.root.meaning}</Text>
          <Text style={[styles.rootNote, { color: t.text }]}>{word.root.note}</Text>
        </View>
      )}

      <Text style={[styles.section, { color: t.muted }]}>KÖKENİN YOLCULUĞU</Text>
      <View style={styles.path}>
        {word.path.map((step, i) => {
          const last = i === word.path.length - 1;
          return (
            <View key={i} style={styles.stepRow}>
              <View style={styles.rail}>
                <View
                  style={[
                    styles.dot,
                    { borderColor: c, backgroundColor: last ? c : t.bg },
                  ]}
                />
                {!last && <View style={[styles.railLine, { backgroundColor: t.line }]} />}
              </View>
              <Text style={[styles.stepText, { color: last ? t.text : t.muted }, last && styles.bold]}>
                {step}
              </Text>
            </View>
          );
        })}
      </View>

      <Text style={[styles.section, { color: t.muted }]}>HİKÂYESİ</Text>
      <Text style={[styles.story, { color: t.text }]}>{word.story}</Text>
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
  section: { fontSize: 12, fontWeight: '700', letterSpacing: 1.4, marginBottom: 12 },
  path: { marginBottom: 28 },
  stepRow: { flexDirection: 'row', minHeight: 36 },
  rail: { width: 24, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, marginTop: 4 },
  railLine: { width: 2, flex: 1, marginVertical: 2 },
  stepText: { flex: 1, fontSize: 15, lineHeight: 21, paddingBottom: 12, paddingLeft: 6 },
  bold: { fontWeight: '700' },
  story: { fontFamily: serif, fontSize: 18, lineHeight: 29 },
  rootBox: { borderWidth: 1, borderLeftWidth: 4, borderRadius: 16, padding: 18, marginBottom: 28 },
  rootForm: { fontSize: 28, fontWeight: '800', marginBottom: 2 },
  rootLang: { fontSize: 13, fontWeight: '600', marginBottom: 12 },
  rootMeaning: { fontSize: 16, fontWeight: '600', lineHeight: 22, marginBottom: 10 },
  rootNote: { fontSize: 16, lineHeight: 25 },
});
