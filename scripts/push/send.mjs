// Günün kelimesini kayıtlı telefona Web Push bildirimi olarak gönderir.
// Ortam değişkenleri (GitHub Secrets):
//   VAPID_PRIVATE_KEY  – sunucu imza anahtarı
//   PUSH_SUBSCRIPTION  – uygulamanın "Bildirimler" sekmesinde verdiği JSON
//                        (birden çok cihaz için JSON dizisi de olabilir)
// Kelime kayıtlara yazdırılmaz.
import { readFileSync } from 'node:fs';
import webpush from 'web-push';

const LABEL = { tr: 'Türkçe', en: 'İngilizce', de: 'Almanca', ota: 'Osmanlıca' };
const FLAG = { tr: '🇹🇷', en: '🇬🇧', de: '🇩🇪', ota: '📜' };

const data = new URL('../../data/', import.meta.url);
const words = JSON.parse(readFileSync(new URL('words.json', data), 'utf8'));
const schedule = JSON.parse(readFileSync(new URL('schedule.json', data), 'utf8'));

const key = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Istanbul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());
const ids = Array.isArray(schedule[key]) ? schedule[key] : [schedule[key]];
const today = ids.map((id) => words.find((w) => w.id === id)).filter(Boolean);
if (today.length === 0) {
  console.error(`${key} için seçilmiş kelime yok.`);
  process.exit(1);
}

const { VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION } = process.env;
if (!VAPID_PRIVATE_KEY || !PUSH_SUBSCRIPTION) {
  console.log('VAPID_PRIVATE_KEY veya PUSH_SUBSCRIPTION tanımlı değil; bildirim atlanıyor.');
  process.exit(0);
}

const publicKey = readFileSync(new URL('vapid-public.txt', import.meta.url), 'utf8').trim();
webpush.setVapidDetails('https://logos514.github.io/Koken/', publicKey, VAPID_PRIVATE_KEY.trim());

let subs = JSON.parse(PUSH_SUBSCRIPTION);
if (!Array.isArray(subs)) subs = [subs];

const concept = today.length > 1 && today.every((w) => w.concept && w.concept === today[0].concept);
const head = concept ? today.find((w) => w.lang === 'tr') ?? today[0] : null;
const payload = JSON.stringify(
  today.length === 1
    ? {
        title: `${FLAG[today[0].lang]} Günün kelimesi: ${today[0].word}`,
        body: `${LABEL[today[0].lang]} · ${today[0].meaning} Kökenini öğrenmek için dokun.`,
        date: key,
      }
    : {
        title: head ? `Günün kelimesi: ${head.word}` : 'Günün kelimeleri',
        body:
          today.map((w) => `${FLAG[w.lang]} ${w.word}`).join('  ·  ') +
          (head ? '\nDört dilde kökenlerini öğrenmek için dokun.' : '\nKökenlerini öğrenmek için dokun.'),
        date: key,
      },
);

let failed = 0;
for (const [i, sub] of subs.entries()) {
  try {
    await webpush.sendNotification(sub, payload, { TTL: 12 * 3600, urgency: 'high' });
    console.log(`Cihaz ${i + 1}: gönderildi.`);
  } catch (e) {
    failed++;
    const gone = e.statusCode === 404 || e.statusCode === 410;
    console.error(
      `Cihaz ${i + 1}: gönderilemedi (HTTP ${e.statusCode ?? '?'}).` +
        (gone ? ' Abonelik geçersiz; uygulamadan bildirimleri yeniden açıp PUSH_SUBSCRIPTION\'ı güncelle.' : ''),
    );
  }
}
if (failed === subs.length) process.exit(1);
