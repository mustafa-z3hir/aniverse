# AniVerse - Sistem Mimarisi

## Genel Bakis

AniVerse, anime izleme, sosyal etkilesim ve oyunlastirma (gamification) ozelliklerini birlestiren bir platformdur. Mimari, monolitik bir baslangicindan mikroservis yapisina evrilebilecek sekilde tasarlanmistir.

## Servis Bilesenleri

```mermaid
graph TB
    subgraph "Istemci Katmani"
        WEB[Next.js Web Uygulamasi]
    end

    subgraph "API Katmani"
        GW[Express API Gateway]
        AUTH[Auth Middleware - JWT]
        RL[Rate Limiter]
        LOG[Request Logger]
    end

    subgraph "Is Mantigi Katmani"
        AS[Anime Servisi]
        US[Kullanici Servisi]
        WS[Izleme Servisi]
        CS[Yorum Servisi]
        GS[Gamification Servisi]
        SS[Sosyal Servis]
        WBS[WebSocket Handler]
    end

    subgraph "Veri Katmani"
        PG[(PostgreSQL)]
        RD[(Redis Cache)]
        PRISMA[Prisma ORM]
    end

    WEB --> GW
    GW --> AUTH
    AUTH --> RL
    RL --> LOG
    LOG --> AS
    LOG --> US
    LOG --> WS
    LOG --> CS
    LOG --> GS
    LOG --> SS
    LOG --> WBS

    AS --> PRISMA
    US --> PRISMA
    WS --> PRISMA
    CS --> PRISMA
    GS --> PRISMA
    SS --> PRISMA

    PRISMA --> PG
    AS --> RD
    WS --> RD
    GS --> RD
```

## Veri Akisi

### Anime Izleme Akisi
```mermaid
sequenceDiagram
    participant K as Kullanici
    participant FE as Frontend
    participant API as Backend API
    participant DB as PostgreSQL
    participant Cache as Redis

    K->>FE: Anime secimi
    FE->>API: GET /anime/:id
    API->>Cache: Cache kontrol
    Cache-->>API: Cache miss
    API->>DB: Anime sorgula
    DB-->>API: Anime verisi
    API->>Cache: Cache'e yaz (TTL: 5dk)
    API-->>FE: Anime detayi
    FE-->>K: Anime sayfasi goster

    K->>FE: Bolum izle
    FE->>API: GET /episode/:id
    API->>DB: Bolum verisi
    API-->>FE: Video URL + metadata
    FE-->>K: Video oynat

    loop Her 30 saniye
        FE->>API: POST /watch/progress
        API->>DB: Progress guncelle
        API->>API: XP hesapla
    end
```

### Kimlik Dogrulama Akisi
```mermaid
sequenceDiagram
    participant K as Kullanici
    participant FE as Frontend
    participant API as Backend
    participant DB as PostgreSQL

    K->>FE: Kayit formu doldur
    FE->>API: POST /auth/register
    API->>API: Sifre hash (bcrypt)
    API->>DB: Kullanici olustur
    API->>API: JWT token olustur
    API-->>FE: Token + Kullanici bilgisi
    FE->>FE: Token'i localStorage'a kaydet
    FE-->>K: Anasayfaya yonlendir
```

## Teknoloji Secim Gerekceleri

| Teknoloji | Gerekce |
|-----------|---------|
| Node.js + TypeScript | Tip guvenligi, buyuk ekiplerde surdurulebilirlik |
| Express | Hafif, esnek, genis eklenti ekosistemi |
| Prisma | Tip-guvenli ORM, kolay migrasyon, otomatik istemci olusturma |
| PostgreSQL | ACID uyumu, JSONB destegi, olceklenebilirlik |
| Redis | Oturum cache, rate limiting, anlik veri |
| Next.js (App Router) | SSR/SSG, SEO, React Server Components |
| TailwindCSS | Hizli UI gelistirme, tutarli tasarim sistemi |
| Docker Compose | Gelistirme ortami tutarliligi |

## Katmanli Mimari Yapisi

```
┌─────────────────────────────────────────┐
│           Istemci (Next.js)              │
├─────────────────────────────────────────┤
│          API Gateway (Express)           │
├─────────────────────────────────────────┤
│     Middleware Zinciri                   │
│  (Auth → Rate Limit → Logger → CORS)    │
├─────────────────────────────────────────┤
│         Route Katmani                    │
├─────────────────────────────────────────┤
│       Controller Katmani                 │
├─────────────────────────────────────────┤
│        Service Katmani                   │
├─────────────────────────────────────────┤
│        Veri Erisim (Prisma)             │
├─────────────────────────────────────────┤
│      PostgreSQL  |  Redis                │
└─────────────────────────────────────────┘
```

## WebSocket Mimarisi (Scaffold)

WebSocket baglantilari canli bildirimler, izleme partileri ve sohbet icin kullanilacaktir:

- `/ws/notifications` - Gercek zamanli bildirimler
- `/ws/watch-party` - Birlikte izleme senkronizasyonu
- `/ws/chat` - Bolum sohbeti

## Guvenlik Katmanlari

1. **JWT Token**: Access token (15dk) + Refresh token (7gun)
2. **bcrypt**: Sifre hashleme (salt rounds: 12)
3. **Rate Limiting**: IP bazli, kullanici bazli
4. **CORS**: Beyaz liste ile origin kontrolu
5. **Helmet**: HTTP guvenlik basliklarini ayarlar
6. **Input Validation**: Zod ile istek dogrulama
