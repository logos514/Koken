# Köken — Günün Kelimesi

Her gün **bir kavramın Türkçe 🇹🇷, İngilizce 🇬🇧, Almanca 🇩🇪 ve Osmanlıca 📜** kelimelerinin etimolojik kökenini anlatan mobil uygulama (Expo / React Native). Örneğin kalem / pen / Stift / قلم. Her gün tek bildirim gelir. Gösterilmemiş kavram kalmazsa yedek olarak eski (kavramsız) kelimelerden her dilden bir tane gelir.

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
- `.github/workflows/daily.yml`: her gün 09:05'te (Türkiye) `scripts/daily.mjs` ile günün kavramını (dört dildeki kelimeleri) seçip `data/schedule.json`'a id dizisi olarak yazar (eski günlerde tek id ya da üç id bulunabilir), ardından `scripts/push/send.mjs` ile Web Push bildirimi gönderir. Gelecek günler önceden seçilmez.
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

`data/words.json` dosyasına yeni bir nesne ekle ve doğrula.

**Kavramlar:** Yeni kelimeler kavram kavram eklenir. Bir kavram dört kayıttan oluşur: Türkçe (`tr`), İngilizce (`en`), Almanca (`de`) ve Osmanlıca (`ota`). Dördü de aynı `concept` değerini taşır (küçük harf, rakam ve tire içeren ASCII; ör. `"kalem"`). Her kavramda her dilden tam olarak bir kayıt olmalıdır. Osmanlıca kayıtta `word` Arap harfleriyle yazılır (ör. `"قلم"`) ve `reading` alanı Latin harfleriyle okunuşu verir (ör. `"kalem"`). `concept` alanı olmayan eski kayıtlar yedek olarak kullanılır. `pos` şunlardan biridir: isim, fiil, sıfat, zarf, ünlem. Uygulama bir kelimeyi şu sırayla gösterir:

1. **Kelimenin yolculuğu** (`journey`): her adımda dil, o dildeki biçim (varsa özgün yazımıyla) ve kısa açıklama.
2. **Peki … kelimesi nereden geliyor?** (`origin`): kökün biçimi ve etimolojik açıklamalar. `lead` verilmezse açıklama sayısına göre "İki temel etimolojik açıklama var:" gibi bir giriş cümlesi kendiliğinden yazılır.
3. **İlginç bir ayrıntı** (`fact`).
4. **Özet** (`summary`): her zaman "Yani" ile başlar.

```json
{
  "id": "tr-kahve",
  "word": "kahve",
  "lang": "tr",
  "concept": "kahve",
  "pos": "isim",
  "meaning": "Kahve ağacının çekirdeklerinden yapılan içecek.",
  "journey": [
    { "lang": "Arapça", "form": "قَهْوَة (qahwa)", "note": "Başlangıçta şarap için kullanılan bir kelimeydi." },
    { "lang": "Osmanlı Türkçesi", "form": "قهوه (kahve)", "note": "16. yüzyılda İstanbul'a ulaştı." }
  ],
  "origin": {
    "form": "qahwa",
    "explanations": ["Birinci açıklama…", "İkinci açıklama…"]
  },
  "fact": "İlginç bir ayrıntı…",
  "summary": "Yani …"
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
