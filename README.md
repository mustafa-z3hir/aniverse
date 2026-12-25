# AniVerse - Anime Izleme Platformu

AniVerse, anime izleme, sosyal etkilesim ve oyunlastirma ozelliklerini birlestiren tam yigin bir platformdur.

## Ozellikler

- **Anime Katalogu**: Anime arama, filtreleme, detay goruntuleme
- **Video Izleme**: Ozel oynatici, ilerleme kaydi, devam et
- **Sosyal**: Yorumlar, arkadaslik, aktivite akisi
- **Gamification**: XP, seviye, rozet sistemi
- **Gercek Zamanli**: WebSocket altyapisi (scaffold)

## Teknoloji Stack

| Katman | Teknoloji |
|--------|-----------|
| Backend | Node.js, TypeScript, Express, Prisma |
| Frontend | Next.js 14, TypeScript, TailwindCSS |
| Veritabani | PostgreSQL 16 |
| Cache | Redis 7 |
| DevOps | Docker Compose |

## Hizli Baslangic

### Gereksinimler

- Node.js 18+
- Docker ve Docker Compose
- npm veya yarn

### Kurulum Adimlari

#### 1. Ortam degiskenlerini ayarla

```bash
# Root dizininden .env dosyasini olustur
cp .env.example .env

# Backend icin de ayni
cp backend/.env.example backend/.env
```

#### 2. Docker servislerini baslat

```bash
docker-compose up -d
```

Bu komut PostgreSQL ve Redis'i baslatir.

#### 3. Backend kurulumu

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

#### 4. Frontend kurulumu

```bash
cd frontend
npm install
```

#### 5. Uygulamayi baslat

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

### Erisim

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **API Saglik Kontrolu**: http://localhost:3001/api/health

### Ornek Kullanici Bilgileri

| Rol | E-posta | Sifre |
|-----|---------|-------|
| Admin | admin@aniverse.com | password123 |
| Kullanici | animefan@aniverse.com | password123 |
| Kullanici | otaku@aniverse.com | password123 |

## Proje Yapisi

```
aniverse/
├── docs/                    # Tasarim dokumanlari
│   ├── 01-sistem-mimarisi.md
│   ├── 02-veritabani-semasi.md
│   ├── 03-api-tasarimi.md
│   ├── 04-frontend-yapisi.md
│   ├── 05-mvp-yol-haritasi.md
│   └── 06-olcekleme-plani.md
├── backend/
│   ├── src/
│   │   ├── controllers/     # Istek isleyicileri
│   │   ├── services/        # Is mantigi
│   │   ├── routes/          # API yonlendirmeleri
│   │   ├── middlewares/     # Auth, hata, rate limit
│   │   ├── utils/           # Yardimci fonksiyonlar
│   │   ├── websocket/       # WebSocket handler
│   │   ├── app.ts           # Express uygulamasi
│   │   └── server.ts        # Sunucu baslatma
│   ├── prisma/
│   │   ├── schema.prisma    # Veritabani semasi
│   │   └── seed.ts          # Ornek veri
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── app/                 # Next.js App Router sayfalari
│   │   ├── (auth)/          # Giris/Kayit
│   │   ├── anime/[id]/      # Anime detay
│   │   ├── watch/           # Izleme sayfasi
│   │   └── profile/         # Profil sayfasi
│   ├── components/          # Yeniden kullanilabilir bilesenler
│   ├── lib/                 # API istemcisi, auth yardimcilari
│   ├── hooks/               # React hook'lari
│   ├── package.json
│   └── tailwind.config.ts
├── docker-compose.yml       # PostgreSQL + Redis
├── .env.example             # Ortam degiskenleri sablonu
└── README.md                # Bu dosya
```

## API Endpoint'leri

| Metod | Yol | Aciklama | Auth |
|-------|-----|----------|------|
| POST | /auth/register | Kayit | - |
| POST | /auth/login | Giris | - |
| GET | /auth/me | Kullanici bilgisi | Gerekli |
| GET | /anime | Anime listesi | - |
| GET | /anime/:id | Anime detay | - |
| POST | /anime | Anime ekle | Admin |
| GET | /anime/:id/episodes | Bolum listesi | - |
| GET | /episode/:id | Bolum detay | - |
| POST | /watch/progress | Ilerleme kaydet | Gerekli |
| GET | /watch/history | Izleme gecmisi | Gerekli |
| GET | /watch/continue | Devam et | Gerekli |
| POST | /social/comment | Yorum ekle | Gerekli |
| GET | /social/comments/:id | Yorumlar | - |
| POST | /social/friend/add | Arkadas ekle | Gerekli |
| GET | /social/feed | Aktivite akisi | Gerekli |
| GET | /user/:id/stats | Kullanici istatistikleri | - |
| GET | /user/:id/badges | Kullanici rozetleri | - |

## Gelistirme

### Veritabani Migrasyon

```bash
cd backend
npx prisma migrate dev --name aciklama
```

### Prisma Studio (Veritabani Arayuzu)

```bash
cd backend
npx prisma studio
```

### TypeScript Kontrolu

```bash
# Backend
cd backend && npx tsc --noEmit

# Frontend
cd frontend && npx tsc --noEmit
```

## Bilinen Sinirlamalar

1. **Video**: Mock URL'ler kullanilmaktadir (BigBuckBunny vb.). Gercek anime videolari icin CDN entegrasyonu gerekir.
2. **Arama**: Basit `contains` sorgusu kullanilir. Gelismis arama icin Elasticsearch eklenmelidir.
3. **WebSocket**: Scaffold olarak mevcuttur, tam implementasyon v3'te planlanmistir.
4. **Gorseller**: Dis URL'ler kullanilmaktadir. Gercek ortamda S3/CDN ile gorsel yukleme eklenmelidir.
5. **E-posta**: Dogrulama ve bildirim e-postalari henuz eklenmemistir.
6. **Rate Limiting**: Bellek tabanli (express-rate-limit). Dagitik ortam icin Redis tabanli limiter gerekir.
7. **Test**: Unit ve integration testleri henuz eklenmemistir.

## Dokumantasyon

Detayli tasarim dokumanlari `docs/` klasorunde bulunabilir:

- [Sistem Mimarisi](docs/01-sistem-mimarisi.md)
- [Veritabani Semasi](docs/02-veritabani-semasi.md)
- [API Tasarimi](docs/03-api-tasarimi.md)
- [Frontend Yapisi](docs/04-frontend-yapisi.md)
- [MVP Yol Haritasi](docs/05-mvp-yol-haritasi.md)
- [Olcekleme Plani](docs/06-olcekleme-plani.md)

## Lisans

MIT

## Brand & Trademark Notice
The source code is licensed under MIT, however the **AniVerse** name, brand identity, and logos are proprietary to **Mustafa Işık** and may not be used in forks or derivative deployments without written permission.
