# Köken — Günün Kelimesi

Her gün rastgele bir **Türkçe 🇹🇷, İngilizce 🇬🇧 ya da Almanca 🇩🇪** kelimenin etimolojik kökenini anlatan mobil uygulama (Expo / React Native). Her yeni kelime için telefona bildirim gelir.

## Çalıştırma

```bash
npm install
npx expo start          # QR kodu Expo Go ile okut
```

> Not: Android'de Expo Go bildirim desteğini kısıtlayabilir. Tam deneyim için development build kullan:
> `npx expo run:android` / `npx expo run:ios` ya da `npx eas-cli@latest build --profile development`.

## Web sürümü (ücretsiz, iPhone dahil)

Adres: https://logos514.github.io/Koken/

- `web/`: bağımlılıksız PWA (ana ekrana eklenebilir, çevrimdışı çalışır).
- `.github/workflows/daily.yml`: her gün 09:05'te (Türkiye) `scripts/daily.mjs` ile günün kelimesini seçip `data/schedule.json`'a yazar, ardından `scripts/push/send.mjs` ile Web Push bildirimi gönderir. Gelecek günler önceden seçilmez.
- `.github/workflows/pages.yml`: `web/` klasörünü GitHub Pages'e yayınlar.

**Bir kerelik kurulum (GitHub ayarları):**
1. Settings → Pages → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → **New repository secret**: `VAPID_PRIVATE_KEY`.
3. Telefonda uygulamayı ana ekrana ekle → Bildirimler → **Bildirimleri aç** → çıkan kodu `PUSH_SUBSCRIPTION` adıyla secret olarak kaydet.

## Telefona kurmak (yerel uygulama)

Ücretsiz bir Expo hesabı (expo.dev) gerekir.

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview   # Android: kurulabilir .apk
npx eas-cli@latest build -p ios --profile preview       # iPhone: Apple Developer hesabı gerekir
```

Derleme bulutta yapılır (10-20 dk); bitince verilen bağlantıyı/QR kodu telefonda açıp kur.

## Nasıl çalışır?

- **Kelime havuzu:** `data/words.json`. Her hafta 7 yeni kelime eklenir. Uygulama her açılışta bu dosyanın güncel hâlini depodan indirir (`src/lib/remote.ts`), yani yeni kelimeler için uygulamayı güncellemeye gerek yoktur. İnternet yoksa gömülü ve önbellekteki kelimelerle çalışır.
- **Rastgele ama tekrarsız:** Her güne atanan kelime telefonda saklanır. Gelecek günler, henüz gösterilmemiş kelimelerden rastgele seçilir; yeni eklenen kelimeler hemen ertesi günlere karışır. Bütün kelimeler gösterildiyse son gösterilenleri atlayarak yeni bir tur başlar.
- **Bildirimler:** Sunucu gerekmez. Uygulama önümüzdeki 60 günün her biri için o günün kelimesini başlığında taşıyan yerel bildirimler kurar (iOS'un 64 bekleyen bildirim sınırının altında). Uygulama her açıldığında pencere ileri kayar.
- **Bildirime dokununca** o günün kelimesi açılır.
- **Ayarlar:** bildirimi aç/kapat, saat seçimi (15 dk adımlarla), deneme bildirimi.

## Yeni kelime eklemek

`data/words.json` dosyasına yeni bir nesne ekle ve doğrula. `pos` şunlardan biridir: isim, fiil, sıfat, zarf, ünlem. `root` kelimenin bilinen en eski kökünü ve anlamını açıklar:

```json
{
  "id": "de-beispiel",
  "word": "Beispiel",
  "lang": "de",
  "pos": "isim",
  "meaning": "Örnek.",
  "path": ["Orta Yüksek Almanca bīspel", "Almanca Beispiel"],
  "story": "Kökenin hikâyesi…",
  "root": {
    "form": "spel",
    "lang": "Eski Yüksek Almanca",
    "meaning": "söz, anlatı",
    "note": "Bilinen en eski kökün ayrıntılı açıklaması…"
  }
}
```

```bash
node scripts/validate-words.mjs
```

`main` dalına gönderildiği anda tüm kullanıcıların uygulamasına bir sonraki açılışta ulaşır.

## Dosyalar

| Dosya | Görev |
|---|---|
| `App.tsx` | Ekranlar: Bugün, Geçmiş, Ayarlar |
| `data/words.json` | Kelime veritabanı |
| `scripts/validate-words.mjs` | Kelime dosyasını denetler |
| `src/lib/daily.ts` | Günlük kelime planı (tekrarsız rastgele seçim) |
| `src/lib/remote.ts` | Yeni kelimeleri depodan indirme ve önbellek |
| `src/lib/notifications.ts` | İzin, Android kanalı, bildirim planlama |
| `src/lib/storage.ts` | Ayarların, planın ve önbelleğin saklanması |
| `src/components/WordView.tsx` | Kelime kartı ve köken zaman çizelgesi |
