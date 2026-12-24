# AniVerse - Frontend Yapisi

## Teknoloji Stack

- **Framework**: Next.js 14 (App Router)
- **Dil**: TypeScript (strict mode)
- **Stil**: TailwindCSS + ozel animasyonlar
- **State Yonetimi**: React Context + SWR (veri getirme)
- **Video**: HTML5 Video API + ozel kontroller

## Sayfa Yapisi

```
app/
├── layout.tsx              # Ana layout (Navbar + Footer)
├── page.tsx                # Anasayfa (Trend + Devam Et)
├── globals.css             # Global stiller + Tailwind
├── (auth)/
│   ├── login/page.tsx      # Giris sayfasi
│   └── register/page.tsx   # Kayit sayfasi
├── anime/
│   └── [id]/page.tsx       # Anime detay sayfasi
├── watch/
│   └── [animeId]/
│       └── [episodeId]/page.tsx  # Izleme sayfasi
└── profile/
    └── [username]/page.tsx  # Profil sayfasi
```

## Component Mimarisi

```
components/
├── VideoPlayer.tsx         # Ozel video oynatici
├── AnimeCard.tsx           # Anime karti (grid/liste)
├── CommentList.tsx         # Yorum listesi + yeni yorum
├── EpisodeList.tsx         # Bolum listesi (sezonlara gore)
├── Navbar.tsx              # Ust navigasyon
├── BadgeDisplay.tsx        # Rozet gosterimi
└── ...
```

## Sayfa Detaylari

### Anasayfa (`/`)
```
┌─────────────────────────────────────────┐
│  [Logo]  Ara...  [Giris] [Kayit]        │  <- Navbar
├─────────────────────────────────────────┤
│                                          │
│  🔥 Trend Animeler                       │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐   │  <- Yatay kaydirmali
│  │    │ │    │ │    │ │    │ │    │   │
│  └────┘ └────┘ └────┘ └────┘ └────┘   │
│                                          │
│  ▶ Devam Et                              │  <- Auth gerektir
│  ┌────────────┐ ┌────────────┐          │
│  │ Anime X    │ │ Anime Y    │          │
│  │ Bolum 5 %45│ │ Bolum 12 %80│         │
│  └────────────┘ └────────────┘          │
│                                          │
│  ⭐ Yeni Eklenenler                      │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐          │
│  │    │ │    │ │    │ │    │          │
│  └────┘ └────┘ └────┘ └────┘          │
└─────────────────────────────────────────┘
```

### Anime Detay (`/anime/[id]`)
```
┌─────────────────────────────────────────┐
│  [Banner Gorsel - Full Width]            │
├─────────────────────────────────────────┤
│  ┌──────┐                                │
│  │Kapak │  Attack on Titan               │
│  │      │  ⭐ 9.1 | TV | 87 Bolum       │
│  │      │  Aksiyon, Dram, Fantezi        │
│  │      │  Studyo: Wit Studio / MAPPA    │
│  └──────┘                                │
│                                          │
│  Ozet:                                   │
│  Devasa duvarlarin arkasinda...          │
│                                          │
│  [Listeye Ekle ▼] [Izlemeye Basla →]    │
├─────────────────────────────────────────┤
│  Sezon 1 | Sezon 2 | Sezon 3 | Sezon 4  │  <- Tab
│  ┌─────────────────────────────────┐    │
│  │ 1. Dusmana Dogru       24dk  ▶ │    │
│  │ 2. O Gun               24dk  ▶ │    │
│  │ 3. Isaret              24dk  ▶ │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│  Yorumlar (23)                           │
│  ┌─────────────────────────────────┐    │
│  │ @animefan42: Harika anime!      │    │
│  │ @otaku99: Finali mukemmeldi     │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

### Izleme Sayfasi (`/watch/[animeId]/[episodeId]`)
```
┌─────────────────────────────────────────────────┐
│  ← Geri   Attack on Titan - Bolum 5             │
├───────────────────────────────────┬─────────────┤
│                                   │ Yorumlar    │
│   ┌───────────────────────────┐   │             │
│   │                           │   │ @user1:     │
│   │     VIDEO PLAYER          │   │ Harika!     │
│   │                           │   │             │
│   │  ▶ ━━━━━━━━━━━━━━━ 12:30 │   │ @user2:     │
│   │  🔊  1x  ⛶  CC  ⏭       │   │ Sasirdim    │
│   └───────────────────────────┘   │             │
│                                   │ [Yorum yaz] │
├───────────────────────────────────┼─────────────┤
│  Sonraki Bolumler                 │             │
│  6. Kucuk Kahraman  |  7. Tuzak  │             │
└───────────────────────────────────┴─────────────┘
```

### Profil (`/profile/[username]`)
```
┌─────────────────────────────────────────┐
│  ┌────┐                                  │
│  │Avtr│  animefan42                      │
│  └────┘  Seviye 12 | 5830 XP            │
│          ━━━━━━━━━━━━━░░░ %97           │  <- XP bar
│                                          │
│  📊 Istatistikler                        │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │
│  │ 156  │ │  8   │ │ 312s │ │  45  │  │
│  │Bolum │ │Anime │ │Saat  │ │Yorum │  │
│  └──────┘ └──────┘ └──────┘ └──────┘  │
│                                          │
│  🏆 Rozetler                             │
│  [🎬 Ilk Adim] [🏃 Maraton] [📺 Otaku] │
│                                          │
│  📋 Listeleri                            │
│  Izliyorum (3) | Tamamladi (8) | Plan(5)│
└─────────────────────────────────────────┘
```

## Video Player Ozellikleri

| Ozellik | Aciklama |
|---------|----------|
| Play/Pause | Tikla veya Space tusu |
| Seek | Progress bar surukle veya ok tuslari (5sn) |
| Hiz | 0.5x, 0.75x, 1x, 1.25x, 1.5x, 2x |
| Tam Ekran | F tusu veya buton |
| Sonraki Bolum | N tusu veya buton |
| Altyazi Toggle | C tusu (mock) |
| Progress Kaydi | Her 30 saniyede sunucuya gonder |
| Ses Kontrolu | Slider + M ile sessize al |

## Navigasyon

```
Navbar (her sayfada):
┌──────────────────────────────────────────────┐
│ [🎬 AniVerse]  [Kesfet]  [Listem]  [🔍 Ara] │
│                         [👤 Profil] [🔔]     │
└──────────────────────────────────────────────┘
```

- **Logo**: Anasayfaya yonlendirir
- **Kesfet**: Tum animeler (filtreleme + arama)
- **Listem**: Kullanicinin anime listeleri
- **Ara**: Anlik arama (debounce 300ms)
- **Profil**: Kullanici menu (dropdown)
- **Bildirim**: Canli bildirim ikonu

## Tema ve Tasarim

### Renk Paleti
```
--bg-primary:    #0f0f23    (Koyu lacivert - ana arka plan)
--bg-secondary:  #1a1a3e    (Ikincil arka plan)
--bg-card:       #252547    (Kart arka plani)
--accent:        #7c3aed    (Mor - ana vurgu)
--accent-hover:  #6d28d9    (Mor hover)
--text-primary:  #f1f5f9    (Ana metin - beyaz)
--text-secondary:#94a3b8    (Ikincil metin - gri)
--success:       #10b981    (Basari - yesil)
--warning:       #f59e0b    (Uyari - turuncu)
--error:         #ef4444    (Hata - kirmizi)
```

### Responsive Tasarim
- **Mobile** (< 768px): Tek sutun, alt navigasyon
- **Tablet** (768-1024px): 2 sutun grid
- **Desktop** (> 1024px): 4-5 sutun grid, yorum sidebar

## Veri Getirme Stratejisi

- **SWR/fetch**: API cagrilari icin
- **Optimistic Updates**: Yorum ekleme, begeni
- **Lazy Loading**: Anime kartlari, gorsel yukleme
- **Debounce**: Arama, progress kaydi
- **Error Boundary**: Sayfa bazli hata yakalama
