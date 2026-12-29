// Köken web uygulaması (GitHub Pages)
const DATA = 'https://raw.githubusercontent.com/logos514/Koken/main/data/';
const VAPID_PUBLIC_KEY =
  'BIH16StucixBqmmmRr52e5qYovB_XZflVpIGhgvhXd5wNWglBcThipppHPjIGWMbDwDKHinnfU6dyBh4M_1gX3E';
const SECRET_URL = 'https://github.com/logos514/Koken/settings/secrets/actions/new';

const LABEL = { tr: 'Türkçe', en: 'İngilizce', de: 'Almanca', ota: 'Osmanlıca' };
const FLAG = { tr: '🇹🇷', en: '🇬🇧', de: '🇩🇪', ota: '📜' };

const LANGS = ['tr', 'en', 'de', 'ota'];
const state = { words: new Map(), schedule: {}, tab: 'today', openKey: null, lang: 'tr', loaded: false, error: false };
const $view = document.getElementById('view');
const $back = document.getElementById('back');

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Türkiye saatine göre bugünün anahtarı (bildirim sunucusuyla aynı) */
function todayKey() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function formatDate(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
}

/** Bir günün kelimeleri (TR, EN, DE sırasıyla). Eski kayıtlar tek id, yenileri id dizisidir. */
function dayWords(key) {
  const v = state.schedule[key];
  const ids = Array.isArray(v) ? v : v ? [v] : [];
  return ids
    .map((id) => state.words.get(id))
    .filter(Boolean)
    .sort((a, b) => LANGS.indexOf(a.lang) - LANGS.indexOf(b.lang));
}

/** Bugüne kadar çıkmış günler (gelecek asla gösterilmez) */
function pastEntries() {
  const t = todayKey();
  return Object.keys(state.schedule)
    .filter((k) => k <= t && dayWords(k).length > 0)
    .sort()
    .reverse();
}

async function getJSON(name) {
  const res = await fetch(`${DATA}${name}?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(res.status);
  return res.json();
}

async function load() {
  try {
    const [words, schedule] = await Promise.all([getJSON('words.json'), getJSON('schedule.json')]);
    state.words = new Map(words.map((w) => [w.id, w]));
    state.schedule = schedule;
    state.error = false;
  } catch {
    state.error = true;
  }
  state.loaded = true;
  render();
}

// ───────────── Görünümler ─────────────

const COUNT = ['', 'Bir', 'İki', 'Üç', 'Dört', 'Beş'];

/** Osmanlıca kelimeler Arap harfleriyle, sağdan sola ve okunuşuyla gösterilir */
function wordTitle(w) {
  if (w.lang !== 'ota') return `<h2 class="word">${esc(w.word)}</h2>`;
  return `<h2 class="word ar" dir="rtl" lang="ota">${esc(w.word)}</h2>${
    w.reading ? `<p class="reading">${esc(w.reading)}</p>` : ''
  }`;
}

function heroHTML(w, key, showDate = true) {
  return `
    ${showDate ? `<p class="date">${esc(formatDate(key))}</p>` : ''}
    <article class="hero" style="--h:var(--${w.lang}-hero)">
      <span class="chip">${FLAG[w.lang]}&nbsp; ${LABEL[w.lang]}${w.pos ? ` · ${esc(w.pos)}` : ''}</span>
      ${wordTitle(w)}
      <p class="meaning">${esc(w.meaning)}</p>
    </article>`;
}

function wordHTML(w, key, showDate = true) {
  if (!w.journey) return legacyHTML(w, key, showDate);
  const c = `var(--${w.lang})`;
  const o = w.origin;
  const n = o.explanations.length;
  const lead = o.lead || (n === 1 ? 'Kabul gören açıklama şöyle:' : `${COUNT[n] || n} temel etimolojik açıklama var:`);
  return `
    ${heroHTML(w, key, showDate)}
    <section class="panel">
      <h3 class="section">Kelimenin yolculuğu</h3>
      <p class="lead">Kelimenin yolculuğu kabaca şöyledir:</p>
      <ol class="path journey" style="--c:${c}">${w.journey
        .map((j) => `<li><span class="j-head"><b>${esc(j.lang)}</b> – <span class="j-form">${esc(j.form)}</span></span><span class="j-note">${esc(j.note)}</span></li>`)
        .join('')}</ol>
    </section>
    <section class="panel root" style="--c:${c}">
      <h3 class="q">Peki <span class="root-form-inline">${esc(o.form)}</span> kelimesi nereden geliyor?</h3>
      <p class="lead">${esc(lead)}</p>
      <ul class="expl">${o.explanations.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
    </section>
    <section class="panel fact">
      <h3 class="section">İlginç bir ayrıntı</h3>
      <p class="story">${esc(w.fact)}</p>
    </section>
    <p class="summary" style="--c:${c}">${esc(w.summary)}</p>`;
}

/** Eski biçimdeki kayıtlar için (geçiş dönemi) */
function legacyHTML(w, key, showDate = true) {
  const c = `var(--${w.lang})`;
  return `
    ${heroHTML(w, key, showDate)}
    <section class="panel">
      <h3 class="section">Kökenin yolculuğu</h3>
      <ol class="path" style="--c:${c}">${(w.path || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
    </section>
    <section class="panel">
      <h3 class="section">Hikâyesi</h3>
      <p class="story">${esc(w.story || '')}</p>
    </section>`;
}

function renderToday() {
  const entries = pastEntries();
  const t = todayKey();
  const key = state.openKey && entries.includes(state.openKey) ? state.openKey : entries[0];
  $back.hidden = !(state.openKey && key !== entries[0]);

  if (!key) {
    return `<p class="muted center pad">İlk kelimelerin yarın sabah 09:05 civarında gelecek.</p>`;
  }
  const notice =
    !state.openKey && key !== t
      ? `<p class="notice">Bugünün kelimeleri sabah 09:05 civarında gelecek. Şimdilik son kelimelerin:</p>`
      : '';
  const list = dayWords(key);
  const w = list.find((x) => x.lang === state.lang) || list[0];
  const switcher =
    list.length > 1
      ? `<div class="langs" role="tablist" style="--n:${list.length}">${list
          .map(
            (x) =>
              `<button class="lang${x === w ? ' on' : ''}" role="tab" aria-selected="${x === w}" data-lang="${x.lang}" style="--c:var(--${x.lang})">${FLAG[x.lang]}<span>${LABEL[x.lang]}</span></button>`,
          )
          .join('')}</div>`
      : '';
  if (!switcher) return notice + wordHTML(w, key);
  return notice + `<p class="date">${esc(formatDate(key))}</p>` + switcher + wordHTML(w, key, false);
}

function renderArchive() {
  $back.hidden = true;
  const entries = pastEntries();
  const items = entries.flatMap((k) => dayWords(k).map((w) => [k, w]));
  const unique = new Set(items.map(([, w]) => w.id)).size;
  return `
    <h2 class="title">Geçmiş kelimeler</h2>
    <p class="sub">${unique} / ${state.words.size} kelime keşfedildi</p>
    ${items
      .map(([k, w]) => {
        return `<button class="row" data-open="${k}" data-lang="${w.lang}" style="--c:var(--${w.lang})">
          <span class="badge" aria-hidden="true">${FLAG[w.lang]}</span>
          <span class="txt"><span class="w"${w.lang === 'ota' ? ' dir="rtl" lang="ota"' : ''}>${esc(w.word)}</span>${
            w.reading ? ` <span class="r">${esc(w.reading)}</span>` : ''
          }
          <span class="m">${LABEL[w.lang]} · ${esc(formatDate(k))}</span></span>
          <span class="chev">›</span></button>`;
      })
      .join('')}`;
}

const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const pushSupported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

async function currentSubscription() {
  if (!pushSupported) return null;
  const reg = await navigator.serviceWorker.ready;
  return reg.pushManager.getSubscription();
}

function subscriptionBox(sub) {
  const json = JSON.stringify(sub);
  return `
    <div class="box">
      <div class="status"><span class="dot ok"></span>Bu cihaz bildirime hazır</div>
      <p>Son bir adım (yalnızca bir kez): aşağıdaki kodu GitHub'a gizli değer olarak kaydet.</p>
      <ol>
        <li><b>Kopyala</b>'ya bas.</li>
        <li><b>GitHub'da aç</b>'a bas (GitHub hesabınla giriş yapmış olmalısın).</li>
        <li><b>Name</b> alanına <code>PUSH_SUBSCRIPTION</code> yaz, <b>Secret</b> alanına yapıştır, <b>Add secret</b>'a bas.</li>
      </ol>
      <textarea id="subjson" readonly>${esc(json)}</textarea>
      <button class="btn" id="copy">Kopyala</button>
      <a class="btn secondary" href="${SECRET_URL}" target="_blank" rel="noopener">GitHub'da aç</a>
    </div>`;
}

async function renderSettings() {
  $back.hidden = true;
  let body = `<h2 class="title">Bildirimler</h2>
    <p class="sub">Her sabah 09:05 civarında günün kelimesi dört dilde (Türkçe, İngilizce, Almanca, Osmanlıca) tek bildirimle telefonuna gelir.</p>`;

  if (isIOS && !isStandalone) {
    return (
      body +
      `<div class="box">
        <h3>Önce ana ekrana ekle</h3>
        <p>iPhone'da bildirimler yalnızca ana ekrana eklenmiş uygulamada çalışır (iOS 16.4 ve üstü).</p>
        <ol>
          <li>Bu sayfayı <b>Safari</b>'de aç.</li>
          <li>Alttaki <b>Paylaş</b> düğmesine (kare ve yukarı ok) bas.</li>
          <li><b>Ana Ekrana Ekle</b>'yi seç.</li>
          <li>Ana ekrandaki <b>Köken</b> simgesinden aç ve bu sekmeye geri gel.</li>
        </ol>
      </div>`
    );
  }
  if (!pushSupported) {
    return body + `<div class="box"><div class="status"><span class="dot warn"></span>Bu tarayıcı bildirimleri desteklemiyor.</div></div>`;
  }
  if (Notification.permission === 'denied') {
    return (
      body +
      `<div class="box"><div class="status"><span class="dot warn"></span>Bildirim izni kapalı</div>
      <p>Ayarlar → Bildirimler → Köken bölümünden izin verip uygulamayı yeniden aç.</p></div>`
    );
  }
  const sub = await currentSubscription();
  if (sub) return body + subscriptionBox(sub);
  return (
    body +
    `<div class="box">
      <div class="status"><span class="dot"></span>Bildirimler kapalı</div>
      <button class="btn" id="enable">Bildirimleri aç</button>
    </div>`
  );
}

function b64ToBytes(b64) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function enablePush() {
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') return render();
  const reg = await navigator.serviceWorker.ready;
  await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: b64ToBytes(VAPID_PUBLIC_KEY),
  });
  render();
}

async function render() {
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));
  if (!state.loaded) return;
  if (state.error && state.tab !== 'settings') {
    $view.innerHTML = `<p class="muted center pad">Kelimeler yüklenemedi. İnternet bağlantını kontrol et.</p>`;
    return;
  }
  if (state.tab === 'today') $view.innerHTML = renderToday();
  else if (state.tab === 'archive') $view.innerHTML = renderArchive();
  else $view.innerHTML = await renderSettings();
  window.scrollTo(0, 0);
}

// ───────────── Olaylar ─────────────

document.querySelector('.tabs').addEventListener('click', (e) => {
  const b = e.target.closest('.tab');
  if (!b) return;
  state.tab = b.dataset.tab;
  if (state.tab === 'today') state.openKey = null;
  render();
});

$back.addEventListener('click', () => {
  state.openKey = null;
  render();
});

$view.addEventListener('click', async (e) => {
  const open = e.target.closest('[data-open]');
  if (open) {
    state.openKey = open.dataset.open;
    if (open.dataset.lang) state.lang = open.dataset.lang;
    state.tab = 'today';
    return render();
  }
  const lang = e.target.closest('[data-lang]');
  if (lang) {
    state.lang = lang.dataset.lang;
    const y = window.scrollY;
    await render();
    return window.scrollTo(0, Math.min(y, document.querySelector('.langs')?.offsetTop ?? 0));
  }
  if (e.target.id === 'enable') {
    e.target.disabled = true;
    e.target.textContent = 'Açılıyor…';
    try {
      await enablePush();
    } catch (err) {
      e.target.disabled = false;
      e.target.textContent = 'Tekrar dene';
      alert('Bildirimler açılamadı: ' + err.message);
    }
  }
  if (e.target.id === 'copy') {
    const ta = document.getElementById('subjson');
    try {
      await navigator.clipboard.writeText(ta.value);
    } catch {
      ta.select();
      document.execCommand('copy');
    }
    e.target.textContent = 'Kopyalandı ✓';
  }
});

// Bildirime dokunulunca o günü aç
const d = new URLSearchParams(location.search).get('d');
if (d) state.openKey = d;
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data?.type === 'open-date') {
      state.openKey = e.data.date;
      state.tab = 'today';
      load();
    }
  });
}

// Uygulama öne gelince yeni günü/kelimeleri çek
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') load();
});

render();
load();
