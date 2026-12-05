# Hosilbor (React + Tailwind)

Fermer hosilini e'lon qiladi, xaridor miqdorini tanlab buyurtma beradi, admin hammasini jonli ko'radi.

- Sayt: **React 18 + Vite + Tailwind CSS** (`src/`)
- Server: `core.js` (mantiq), `api/` (Vercel), `server.js` (kompyuterda)

## Kompyuterda
```
npm install
npm run build
npm start          # http://localhost:5173
```
Admin paroli terminalda chiqadi (`data/admin-parol.txt`), login: `admin`.
Sayt ustida ishlash: bir terminalda `npm start`, ikkinchisida `npm run dev` (http://localhost:5174).

## Vercel
1. Kodni GitHub'ga yuklang, Vercel'da **Add New > Project** orqali tanlang. Framework avtomatik **Vite** bo'ladi, sozlamalarga tegmang.
2. **Environment Variables**:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - `ADMIN_PASSWORD` (kamida 8 belgi)
   - `SESSION_SECRET` (ixtiyoriy)
3. Deploy. Env o'zgartirsangiz, Redeploy qiling.

Upstash Redis: https://upstash.com da bepul baza yarating (yoki Vercel > Storage > Upstash Redis).

## Demo akkauntlar
Fermer: 90 111 11 11 / demo12345. Xaridor: 90 555 55 55 / demo12345.

## Papkalar
```
src/        React kodi (pages/, components/, store.jsx)
public/     rasmlar
api/        Vercel funksiyasi
core.js     server mantig'i
lib/        baza (fayl / Upstash)
```
Rasmlar: Fruits-360, Mihai Oltean, CC BY-SA 4.0.
