# Köken — Günün Kelimesi

Her gün rastgele bir **Türkçe 🇹🇷, İngilizce 🇬🇧 ya da Almanca 🇩🇪** kelimenin etimolojik kökenini anlatan mobil uygulama (Expo / React Native). Her yeni kelime için telefona bildirim gelir.

## Çalıştırma

```bash
npm install
npx expo start          # QR kodu Expo Go ile okut
```

> Not: Android'de Expo Go bildirim desteğini kısıtlayabilir. Tam deneyim için development build kullan:
> `npx expo run:android` / `npx expo run:ios` ya da `npx eas-cli@latest build --profile development`.

## Nasıl çalışır?

- **Rastgele ama tekrarsız:** İlk açılışta cihaza özel bir tohum (seed) üretilir. Kelimeler bu tohumla karıştırılır; liste bitmeden hiçbir kelime tekrar etmez, bitince yeni bir karışık sırayla devam eder.
- **Bildirimler:** Sunucu gerekmez. Uygulama, önümüzdeki 60 günün her biri için o günün kelimesini başlığında taşıyan yerel bildirimler kurar (iOS'un 64 bekleyen bildirim sınırının altında). Uygulama her açıldığında pencere ileri kayar.
- **Bildirime dokununca** o günün kelimesi açılır.
- **Ayarlar:** bildirimi aç/kapat, saat seçimi (15 dk adımlarla), deneme bildirimi.

## Yeni kelime eklemek

`src/data/words.ts` dosyasındaki `WORDS` dizisine yeni bir nesne ekle:

```ts
{
  id: 'de-ornek',          // benzersiz
  word: 'Beispiel',
  lang: 'de',              // 'tr' | 'en' | 'de'
  meaning: 'Örnek.',
  path: ['Eski Yüksek Almanca bīspel', 'Almanca Beispiel'],
  story: 'Kökenin hikâyesi…',
}
```

## Dosyalar

| Dosya | Görev |
|---|---|
| `App.tsx` | Ekranlar: Bugün, Geçmiş, Ayarlar |
| `src/data/words.ts` | Kelime veritabanı (şu an 51 kelime) |
| `src/lib/daily.ts` | Güne göre kelime seçimi (tohumlu karıştırma) |
| `src/lib/notifications.ts` | İzin, Android kanalı, bildirim planlama |
| `src/lib/storage.ts` | Ayarların AsyncStorage'da saklanması |
| `src/components/WordView.tsx` | Kelime kartı ve köken zaman çizelgesi |
