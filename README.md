# Courtline

Website resmi **Courtline** — pengalaman padel indoor premium di Cimahi. Menampilkan informasi lapangan, fasilitas, harga, galeri foto, aturan bermain, ulasan pengunjung, dan kontak.

## Fitur

- **Landing page satu halaman** dengan navigasi anchor (Hero, Tentang, Fasilitas, Lapangan, Harga, Galeri, Aturan, Ulasan, Kontak)
- **Loading screen** dengan preload aset (gambar & video) sebelum konten ditampilkan
- **Animasi** menggunakan Motion (Framer Motion) — scroll reveal, stagger, count-up
- **Galeri foto** interaktif dengan modal dan carousel (Swiper)
- **Video hero** autoplay yang aman di perangkat mobile
- **Rating & ulasan stabil** — data rating/review_count dari SQLite, refresh otomatis setiap 1 jam
- **Backend API** Express + SQLite untuk komentar dan feedback
- **Responsif** — dioptimalkan untuk desktop dan mobile

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18, Vite 6, React Router |
| Styling | Tailwind CSS |
| Animasi | Motion |
| Carousel | Swiper |
| Backend | Express, better-sqlite3 |
| Database | SQLite (`server/courtline.db`) |

## Prasyarat

- [Node.js](https://nodejs.org/) v18 atau lebih baru
- npm

## Instalasi

### Dari arsip ZIP

1. Ekstrak arsip `Courtline-website.zip` ke folder tujuan.
2. Masuk ke folder proyek:

```bash
cd Courtline-website
```

3. Pasang dependensi:

```bash
npm install
```

4. Salin file environment contoh (opsional, untuk admin API & konfigurasi server):

```bash
cp .env.example .env
```

Edit `.env` sesuai kebutuhan (misalnya `ADMIN_API_KEY`).

### Dari Git (opsional)

```bash
git clone <url-repo> Courtline-website
cd Courtline-website
npm install
cp .env.example .env
```

## Production (Server)

Website production di-host di:

- **Website:** https://courtline.malikfajar.me
- **API rating:** https://courtline.malikfajar.me/api/venue_stats

Nginx mem-proxy semua request `/api/*` ke backend Express (`127.0.0.1:3001`). Frontend memakai path relatif `/api`, jadi di browser otomatis mengarah ke domain production — **tidak perlu akses localhost**.

### Deploy perubahan ke production

```bash
cd /data/courtline-last-revisi4
npm run build
sudo systemctl restart courtline-api
```

Cek API publik:

```bash
curl https://courtline.malikfajar.me/api/venue_stats
```

### Restart API di server (systemd)

```bash
sudo systemctl restart courtline-api
sudo systemctl status courtline-api
```

Service: `courtline-api.service` · Working dir: `/data/courtline-last-revisi4`

## Menjalankan Development (lokal)

### Opsi A — Satu terminal (disarankan)

Jalankan frontend dan backend sekaligus:

```bash
npm run dev:all
```

Perintah ini menjalankan API di background (`localhost:3001`) lalu Vite di foreground (`localhost:5173`). Request ke `/api` otomatis di-proxy ke backend.

Untuk menghentikan:
- Tekan `Ctrl+C` untuk menghentikan Vite
- Lalu hentikan API dengan perintah di bagian **Restart API** di bawah

### Opsi B — Dua terminal terpisah

**Terminal 1 — Frontend (Vite):**

```bash
npm run dev
```

Frontend berjalan di `http://localhost:5173`. Request ke `/api` otomatis di-proxy ke backend.

**Terminal 2 — Backend (Express):**

```bash
npm run server
```

API berjalan di `http://localhost:3001`. Database SQLite dibuat otomatis saat pertama kali dijalankan.

### Restart API

Jika endpoint API tidak merespons atau setelah mengubah kode backend, restart server API:

```bash
# Dari folder project Courtline-website
npm run restart:server
```

Atau manual:

```bash
fuser -k 3001/tcp 2>/dev/null
sleep 1
nohup node server/index.js > /tmp/courtline-api.log 2>&1 &
```

Cek API sudah jalan:

```bash
curl http://localhost:3001/api/venue_stats
```

Jika port 3001 dipakai proses `root` dan `fuser` gagal, gunakan:

```bash
sudo fuser -k 3001/tcp
npm run server
```

**Catatan:** Di server production, gunakan URL `https://courtline.malikfajar.me/api/venue_stats` — bukan localhost.

### Menjalankan di background (tanpa menempel terminal)

Jika terminal hanya bisa dipakai sekali dan tidak boleh dibiarkan terbuka:

```bash
# API
nohup node server/index.js > /tmp/courtline-api.log 2>&1 &

# Frontend
nohup npm run dev > /tmp/courtline-vite.log 2>&1 &
```

Buka website: `http://localhost:5173`

Cek log jika ada masalah:

```bash
tail -f /tmp/courtline-api.log
tail -f /tmp/courtline-vite.log
```

## Build Production

```bash
npm run build
npm run preview
```

Output build ada di folder `dist/`.

## Struktur Proyek

```
Courtline-website/
├── public/              # Aset statis (favicon, gambar, video)
├── server/
│   └── index.js         # API Express + SQLite
├── src/
│   ├── components/
│   │   ├── animations/  # LoadingScreen, CountUp, ScrollReveal, dll.
│   │   ├── gallery/     # GalleryModal
│   │   ├── layout/      # Navbar, Footer
│   │   ├── sections/    # Hero, About, Courts, Pricing, dll.
│   │   └── ui/          # LoadingImage
│   ├── context/         # AppReadyContext
│   ├── data/            # Data galeri foto
│   ├── config/          # api.js — base URL & endpoint production
│   ├── hooks/           # useSafeAutoplayVideo, useVenueStats
│   ├── pages/           # HomePage
│   └── utils/           # preloadAssets, scrollHome
├── index.html
├── vite.config.js
└── package.json
```

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/venue_stats` | Ambil rating agregat & jumlah ulasan |
| `PUT` | `/api/venue_stats` | Update rating (memerlukan `Authorization: Bearer <ADMIN_API_KEY>`) |
| `GET` | `/api/venue-stats` | Alias lama |
| `GET` | `/api/reviews` | Ulasan published (`is_published = 1`) |
| `GET` | `/api/comments` | Komentar approved saja |
| `POST` | `/api/comments` | Kirim komentar (status `pending`, rate limit 3/15 menit) |
| `POST` | `/api/feedback` | Kirim feedback (rate limit 3/15 menit) |
| `POST` | `/api/contact` | Alias untuk feedback |

### Keamanan admin

Setel `ADMIN_API_KEY` di environment server (lihat `.env.example`).

```bash
curl -X PUT http://localhost:3001/api/venue_stats \
  -H "Authorization: Bearer $ADMIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5.0,
    "review_count": 199,
    "review_total": 30,
    "cleanliness_rating": 4.98,
    "court_condition_rating": 4.96,
    "communication_rating": 4.96
  }'
```

### Backup database

Backup manual:

```bash
npm run backup:db
```

File disimpan di `backups/courtline-YYYY-MM-DD.db`.

Untuk production, jadwalkan via cron:

```bash
0 3 * * * cd /path/to/Courtline-website && npm run backup:db
```

## Booking

Reservasi lapangan dilakukan melalui [ayo.co.id/v/courtline](https://ayo.co.id/v/courtline).

## Lokasi

**Courtline**  
Blue Sky Industrial Estate (BSI), Jalan Nanjung No. 2  
Kecamatan Cimahi Selatan, Kota Cimahi, Jawa Barat 40533

Jam operasional: Setiap hari, 06:00 – 00:00 WIB

## Lisensi

Proyek privat. Hak cipta milik Courtline.
