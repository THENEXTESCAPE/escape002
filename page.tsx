# ESCAPE Website

GitHub ve Vercel uyumlu Next.js projesi.

## GitHub'a yükleme

ZIP dosyasını aç. GitHub reposuna ZIP dosyasını değil, klasörün içindeki dosyaları yükle.

GitHub ana ekranında şunlar görünmeli:

```txt
app/
components/
lib/
public/
package.json
next.config.mjs
tsconfig.json
README.md
.gitignore
```

Eğer ana ekranda sadece `escape-final/` diye tek klasör görünüyorsa yanlış yüklenmiştir.

## Vercel ayarı

Vercel otomatik olarak Next.js olduğunu algılar.

- Framework Preset: Next.js
- Install Command: npm install
- Build Command: npm run build
- Output Directory: boş kalsın

## Etkinlik adı ve sayaç tarihi değiştirme

Şu dosyayı aç:

```txt
lib/event-config.ts
```

Buradan değiştir:

```ts
eventName: 'ESCAPE001',
eventDate: '2026-08-22T18:00:00+03:00',
```

Örnek:

```ts
eventName: 'ESCAPE002',
eventDate: '2026-09-14T20:00:00+03:00',
```

## Logo değiştirme

Varsayılan logo şu dosyada:

```txt
public/images/escape-logo.svg
```

Kendi logonu kullanmak için:

1. Logonu `public/images/` klasörüne yükle.
2. Örneğin dosya adı `my-logo.png` olsun.
3. `lib/event-config.ts` içinde şu satırı değiştir:

```ts
logoPath: '/images/my-logo.png'
```

## WhatsApp numarası

Numara şu dosyada:

```txt
lib/event-config.ts
```

Şu formatta durmalı:

```ts
whatsappNumber: '905376470903'
```

Türkiye numarası için başında `90` olmalı, sıfır olmamalı.

## Lokal çalıştırma

```bash
npm install
npm run dev
```

Sonra tarayıcıda:

```txt
http://localhost:3000
```
