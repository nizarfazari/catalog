# Cozy Stuff — Frontend (Next.js)

Toko kaos band, **frontend saja** (tanpa backend/database). Dibuat dari desain High Fidelity "Cozy Stuff".

## Stack
- Next.js 16 (App Router) + React 19 + TypeScript
- CSS global biasa (`app/globals.css`), font via `next/font` (Anton + Inter)
- State keranjang & favorit di `localStorage` (`lib/store.tsx`)
- Data produk statis di `lib/data.ts`, gambar di `public/img/`

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Halaman
`/` Beranda · `/katalog` · `/produk/[id]` · `/keranjang` · `/checkout` · `/favorit` · `/login` · `/tentang`

Login, voucher, dan pembayaran hanya tampilan (belum ada backend).
