# AniVerse - Veritabani Semasi

## ER Diyagrami

```mermaid
erDiagram
    User ||--o{ WatchProgress : izler
    User ||--o{ Comment : yazar
    User ||--o{ CommentReply : yanitlar
    User ||--o{ Friend : arkadaslik
    User ||--o{ Follow : takip
    User ||--o{ UserBadge : kazanir
    User ||--o{ XPLog : kazanir
    User ||--o{ ActivityFeed : uretir
    User ||--o{ AnimeList : olusturur

    Anime ||--o{ Season : icerir
    Season ||--o{ Episode : icerir
    Anime ||--o{ AnimeListItem : listelenir

    Episode ||--o{ WatchProgress : izlenir
    Episode ||--o{ Comment : yorumlanir

    AnimeList ||--o{ AnimeListItem : icerir
    Badge ||--o{ UserBadge : verilir
    Comment ||--o{ CommentReply : yanitlanir
```

## Tablolar

### User (Kullanici)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | Benzersiz kimlik |
| email | VARCHAR(255) | UNIQUE, NOT NULL | E-posta adresi |
| username | VARCHAR(50) | UNIQUE, NOT NULL | Kullanici adi |
| passwordHash | VARCHAR(255) | NOT NULL | bcrypt hash |
| displayName | VARCHAR(100) | | Gorunen ad |
| avatar | VARCHAR(500) | | Profil resmi URL |
| bio | TEXT | | Biyografi |
| role | ENUM | DEFAULT 'user' | user, admin, moderator |
| level | INT | DEFAULT 1 | Kullanici seviyesi |
| xp | INT | DEFAULT 0 | Toplam deneyim puani |
| isActive | BOOLEAN | DEFAULT true | Hesap durumu |
| createdAt | TIMESTAMP | DEFAULT now() | Olusturulma tarihi |
| updatedAt | TIMESTAMP | auto | Guncellenme tarihi |

**Indeksler**: email (unique), username (unique), role, createdAt

### Anime
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | Benzersiz kimlik |
| title | VARCHAR(255) | NOT NULL | Anime basligi |
| titleOriginal | VARCHAR(255) | | Orijinal baslik (Japonca) |
| slug | VARCHAR(255) | UNIQUE | URL-dostu isim |
| synopsis | TEXT | | Ozet |
| coverImage | VARCHAR(500) | | Kapak gorseli URL |
| bannerImage | VARCHAR(500) | | Banner gorseli URL |
| type | ENUM | | tv, movie, ova, ona, special |
| status | ENUM | | airing, completed, upcoming |
| releaseYear | INT | | Yayin yili |
| studio | VARCHAR(100) | | Yapim studyosu |
| genres | TEXT[] | | Turler dizisi |
| rating | FLOAT | DEFAULT 0 | Ortalama puan |
| totalEpisodes | INT | | Toplam bolum sayisi |
| createdAt | TIMESTAMP | DEFAULT now() | |
| updatedAt | TIMESTAMP | auto | |

**Indeksler**: slug (unique), title, status, releaseYear, genres (GIN)

### Season (Sezon)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| animeId | UUID | FK -> Anime | Bagli anime |
| number | INT | NOT NULL | Sezon numarasi |
| title | VARCHAR(255) | | Sezon basligi |
| createdAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: (animeId, number) UNIQUE

### Episode (Bolum)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| seasonId | UUID | FK -> Season | Bagli sezon |
| animeId | UUID | FK -> Anime | Bagli anime |
| number | INT | NOT NULL | Bolum numarasi |
| title | VARCHAR(255) | NOT NULL | Bolum basligi |
| synopsis | TEXT | | Bolum ozeti |
| duration | INT | | Sure (saniye) |
| videoUrl | VARCHAR(500) | NOT NULL | Video URL |
| thumbnailUrl | VARCHAR(500) | | Onizleme gorseli |
| releaseDate | TIMESTAMP | | Yayin tarihi |
| createdAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: (seasonId, number) UNIQUE, animeId, releaseDate

### WatchProgress (Izleme Ilerlemesi)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| userId | UUID | FK -> User | |
| episodeId | UUID | FK -> Episode | |
| animeId | UUID | FK -> Anime | |
| currentTime | INT | DEFAULT 0 | Mevcut sure (saniye) |
| duration | INT | | Toplam sure |
| percentage | FLOAT | DEFAULT 0 | Yuzde tamamlanma |
| completed | BOOLEAN | DEFAULT false | Tamamlandi mi |
| lastWatchedAt | TIMESTAMP | DEFAULT now() | Son izleme zamani |
| createdAt | TIMESTAMP | DEFAULT now() | |
| updatedAt | TIMESTAMP | auto | |

**Indeksler**: (userId, episodeId) UNIQUE, userId + lastWatchedAt (composite), animeId

### Comment (Yorum)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| userId | UUID | FK -> User | Yazan kullanici |
| episodeId | UUID | FK -> Episode | Yorum yapilan bolum |
| content | TEXT | NOT NULL | Yorum icerigi |
| spoiler | BOOLEAN | DEFAULT false | Spoiler iceriyor mu |
| likes | INT | DEFAULT 0 | Begeni sayisi |
| createdAt | TIMESTAMP | DEFAULT now() | |
| updatedAt | TIMESTAMP | auto | |

**Indeksler**: episodeId, userId, createdAt

### CommentReply (Yorum Yaniti)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| commentId | UUID | FK -> Comment | Ana yorum |
| userId | UUID | FK -> User | Yanit veren |
| content | TEXT | NOT NULL | Yanit icerigi |
| createdAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: commentId, userId

### Friend (Arkadaslik)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| requesterId | UUID | FK -> User | Istek gonderen |
| addresseeId | UUID | FK -> User | Istek alan |
| status | ENUM | | pending, accepted, rejected |
| createdAt | TIMESTAMP | DEFAULT now() | |
| updatedAt | TIMESTAMP | auto | |

**Indeksler**: (requesterId, addresseeId) UNIQUE, status

### Follow (Takip)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| followerId | UUID | FK -> User | Takip eden |
| followingId | UUID | FK -> User | Takip edilen |
| createdAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: (followerId, followingId) UNIQUE

### Badge (Rozet)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| name | VARCHAR(100) | UNIQUE | Rozet adi |
| description | TEXT | | Aciklama |
| icon | VARCHAR(500) | | Rozet ikonu URL |
| condition | VARCHAR(255) | | Kazanma kosulu |
| xpReward | INT | DEFAULT 0 | Verilen XP |
| createdAt | TIMESTAMP | DEFAULT now() | |

### UserBadge (Kullanici Rozeti)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| userId | UUID | FK -> User | |
| badgeId | UUID | FK -> Badge | |
| earnedAt | TIMESTAMP | DEFAULT now() | Kazanilma tarihi |

**Indeksler**: (userId, badgeId) UNIQUE

### XPLog (XP Kaydi)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| userId | UUID | FK -> User | |
| amount | INT | NOT NULL | XP miktari |
| reason | VARCHAR(255) | | Kazanma nedeni |
| createdAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: userId, createdAt

### ActivityFeed (Aktivite Akisi)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| userId | UUID | FK -> User | Aktiviteyi yapan |
| type | ENUM | | watch, comment, badge, friend, list |
| targetId | VARCHAR(255) | | Ilgili kayit ID |
| metadata | JSONB | | Ek veri |
| createdAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: userId, type, createdAt DESC

### AnimeList (Anime Listesi)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| userId | UUID | FK -> User | Liste sahibi |
| name | VARCHAR(100) | NOT NULL | Liste adi |
| type | ENUM | | watching, completed, planToWatch, dropped, onHold |
| isPublic | BOOLEAN | DEFAULT true | Herkese acik mi |
| createdAt | TIMESTAMP | DEFAULT now() | |
| updatedAt | TIMESTAMP | auto | |

**Indeksler**: userId, type

### AnimeListItem (Liste Ogesi)
| Alan | Tip | Kisitlama | Aciklama |
|------|-----|-----------|----------|
| id | UUID | PK | |
| listId | UUID | FK -> AnimeList | Bagli liste |
| animeId | UUID | FK -> Anime | |
| score | INT | | 1-10 puan |
| note | TEXT | | Kisisel not |
| addedAt | TIMESTAMP | DEFAULT now() | |

**Indeksler**: (listId, animeId) UNIQUE

## Performans Notlari

1. **Composite Index'ler**: Sik birlikte sorgulanan alanlar icin
2. **GIN Index**: genres dizisi icin tam metin arama
3. **Partial Index**: Aktif kullanicilari hizli filtreleme
4. **Connection Pooling**: Prisma bağlantı havuzu (varsayılan: 10)
5. **Soft Delete**: Kullanici ve icerik silme islemleri icin `isActive` alani
