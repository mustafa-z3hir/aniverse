# AniVerse - API Tasarimi

## Genel Bilgiler

- **Base URL**: `http://localhost:3001/api`
- **Format**: JSON
- **Kimlik Dogrulama**: Bearer Token (JWT)
- **Hata Formati**: `{ "success": false, "message": "Turkce hata mesaji" }`

## Basarili Yanit Formati
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100
  }
}
```

---

## Auth (Kimlik Dogrulama)

### POST /auth/register
Yeni kullanici kaydı olusturur.

**Request:**
```json
{
  "email": "kullanici@ornek.com",
  "username": "animefan42",
  "password": "guvenliSifre123",
  "displayName": "Anime Sever"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "kullanici@ornek.com",
      "username": "animefan42",
      "displayName": "Anime Sever",
      "role": "user",
      "level": 1,
      "xp": 0
    },
    "token": "eyJhbGciOiJIUzI1NiJ9..."
  }
}
```

### POST /auth/login
Mevcut kullanici girisi.

**Request:**
```json
{
  "email": "kullanici@ornek.com",
  "password": "guvenliSifre123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiJ9..."
  }
}
```

### GET /auth/me
Mevcut kullanici bilgilerini getirir. (Auth gerekli)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "kullanici@ornek.com",
    "username": "animefan42",
    "displayName": "Anime Sever",
    "role": "user",
    "level": 5,
    "xp": 2450,
    "avatar": "https://...",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Anime

### GET /anime
Anime listesini getirir. Filtreleme ve sayfalama destekler.

**Query Parametreleri:**
- `page` (varsayilan: 1)
- `limit` (varsayilan: 20, maks: 50)
- `search` - Baslik aramasi
- `genre` - Tur filtresi
- `status` - airing, completed, upcoming
- `sort` - rating, releaseYear, title
- `order` - asc, desc

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Attack on Titan",
      "slug": "attack-on-titan",
      "coverImage": "https://...",
      "type": "tv",
      "status": "completed",
      "rating": 9.1,
      "genres": ["aksiyon", "dram", "fantezi"],
      "totalEpisodes": 87
    }
  ],
  "meta": { "page": 1, "limit": 20, "total": 5 }
}
```

### GET /anime/:id
Tek anime detayini getirir.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Attack on Titan",
    "titleOriginal": "進撃の巨人",
    "slug": "attack-on-titan",
    "synopsis": "Devasa duvarlarin arkasinda...",
    "coverImage": "https://...",
    "bannerImage": "https://...",
    "type": "tv",
    "status": "completed",
    "releaseYear": 2013,
    "studio": "Wit Studio / MAPPA",
    "genres": ["aksiyon", "dram", "fantezi"],
    "rating": 9.1,
    "totalEpisodes": 87,
    "seasons": [
      {
        "id": "uuid",
        "number": 1,
        "title": "Sezon 1",
        "episodeCount": 25
      }
    ]
  }
}
```

### POST /anime (Admin)
Yeni anime ekler. (Admin yetkisi gerekli)

**Request:**
```json
{
  "title": "Chainsaw Man",
  "titleOriginal": "チェンソーマン",
  "synopsis": "Denji, babasi...",
  "coverImage": "https://...",
  "type": "tv",
  "status": "airing",
  "releaseYear": 2022,
  "studio": "MAPPA",
  "genres": ["aksiyon", "korku", "dogaustu"]
}
```

---

## Episode (Bolum)

### GET /anime/:id/episodes
Anime bolumlerini sezonlara gore getirir.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "seasonNumber": 1,
      "seasonTitle": "Sezon 1",
      "episodes": [
        {
          "id": "uuid",
          "number": 1,
          "title": "Dusmana Dogru",
          "duration": 1440,
          "thumbnailUrl": "https://...",
          "releaseDate": "2013-04-07T00:00:00Z"
        }
      ]
    }
  ]
}
```

### GET /episode/:id
Tek bolum detayini getirir (video URL dahil).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "number": 1,
    "title": "Dusmana Dogru",
    "synopsis": "Bolum ozeti...",
    "duration": 1440,
    "videoUrl": "https://sample-videos.com/video.mp4",
    "thumbnailUrl": "https://...",
    "animeId": "uuid",
    "animeTitle": "Attack on Titan",
    "nextEpisodeId": "uuid-next",
    "prevEpisodeId": null
  }
}
```

---

## Watch (Izleme)

### POST /watch/progress
Izleme ilerlemesini kaydeder. (Auth gerekli)

**Request:**
```json
{
  "episodeId": "uuid",
  "currentTime": 720,
  "duration": 1440
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "percentage": 50,
    "completed": false,
    "xpEarned": 5
  }
}
```

### GET /watch/history
Kullanicinin izleme gecmisini getirir. (Auth gerekli)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "episodeId": "uuid",
      "animeTitle": "Attack on Titan",
      "episodeNumber": 5,
      "episodeTitle": "Ilk Savas",
      "percentage": 75,
      "lastWatchedAt": "2024-03-15T14:30:00Z",
      "coverImage": "https://..."
    }
  ]
}
```

### GET /watch/continue
Devam edilecek animeleri getirir. (Auth gerekli)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "animeId": "uuid",
      "animeTitle": "Demon Slayer",
      "coverImage": "https://...",
      "lastEpisode": {
        "id": "uuid",
        "number": 3,
        "title": "Sabun Kokusu",
        "percentage": 45,
        "currentTime": 650
      },
      "nextEpisode": {
        "id": "uuid",
        "number": 4,
        "title": "Son Secim"
      }
    }
  ]
}
```

---

## Social (Sosyal)

### POST /comment
Bolume yorum ekler. (Auth gerekli)

**Request:**
```json
{
  "episodeId": "uuid",
  "content": "Bu bolum inanilmazdi!",
  "spoiler": false
}
```

### GET /comments/:episodeId
Bolum yorumlarini getirir.

**Query Parametreleri:**
- `page`, `limit`
- `sort` - newest, oldest, popular

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "content": "Bu bolum inanilmazdi!",
      "spoiler": false,
      "likes": 12,
      "user": {
        "id": "uuid",
        "username": "animefan42",
        "avatar": "https://..."
      },
      "replies": [
        {
          "id": "uuid",
          "content": "Katiliyorum!",
          "user": { "username": "otaku99" },
          "createdAt": "2024-03-15T15:00:00Z"
        }
      ],
      "createdAt": "2024-03-15T14:30:00Z"
    }
  ]
}
```

### POST /friend/add
Arkadaslik istegi gonderir. (Auth gerekli)

**Request:**
```json
{
  "addresseeId": "uuid"
}
```

### GET /feed
Kullanicinin aktivite akisini getirir. (Auth gerekli)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "watch",
      "user": { "username": "animefan42", "avatar": "..." },
      "metadata": {
        "animeTitle": "One Piece",
        "episodeNumber": 1050
      },
      "createdAt": "2024-03-15T14:30:00Z"
    }
  ]
}
```

---

## Gamification (Oyunlastirma)

### GET /user/:id/stats
Kullanici istatistiklerini getirir.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "level": 12,
    "xp": 5830,
    "xpToNextLevel": 6000,
    "totalWatchTime": 18720,
    "episodesWatched": 156,
    "animeCompleted": 8,
    "commentsWritten": 45,
    "badgeCount": 7,
    "streak": 5
  }
}
```

### GET /user/:id/badges
Kullanicinin rozetlerini getirir.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Ilk Adim",
      "description": "Ilk bolumunu izle",
      "icon": "🎬",
      "earnedAt": "2024-01-15T10:30:00Z"
    },
    {
      "id": "uuid",
      "name": "Maraton Kosucu",
      "description": "Bir gunde 10 bolum izle",
      "icon": "🏃",
      "earnedAt": "2024-02-20T22:00:00Z"
    }
  ]
}
```

---

## Hata Kodlari

| HTTP Kodu | Anlami | Ornek Mesaj |
|-----------|--------|-------------|
| 400 | Gecersiz istek | "E-posta formati gecersiz" |
| 401 | Yetkisiz | "Oturum suresi doldu, tekrar giris yapin" |
| 403 | Erisim engeli | "Bu islemi yapmaya yetkiniz yok" |
| 404 | Bulunamadi | "Anime bulunamadi" |
| 409 | Catisma | "Bu e-posta zaten kayitli" |
| 429 | Istek limiti | "Cok fazla istek, lutfen bekleyin" |
| 500 | Sunucu hatasi | "Beklenmeyen bir hata olustu" |
