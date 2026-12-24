import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Veritabani seed islemi baslatiliyor...');

  // Kullanicilar olustur
  const passwordHash = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@aniverse.com' },
    update: {},
    create: {
      email: 'admin@aniverse.com',
      username: 'admin',
      passwordHash,
      displayName: 'AniVerse Admin',
      role: 'admin',
      level: 50,
      xp: 25000,
      bio: 'AniVerse platform yoneticisi',
    },
  });

  const user1 = await prisma.user.upsert({
    where: { email: 'animefan@aniverse.com' },
    update: {},
    create: {
      email: 'animefan@aniverse.com',
      username: 'animefan42',
      passwordHash,
      displayName: 'Anime Sever',
      role: 'user',
      level: 12,
      xp: 5830,
      bio: 'Anime tutkunu, One Piece hayrani',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'otaku@aniverse.com' },
    update: {},
    create: {
      email: 'otaku@aniverse.com',
      username: 'otaku99',
      passwordHash,
      displayName: 'Otaku Sensei',
      role: 'user',
      level: 8,
      xp: 3200,
      bio: 'Shonen anime uzmaniyim',
    },
  });

  console.log('Kullanicilar olusturuldu');

  // Animeler olustur
  const animeData = [
    {
      title: 'Attack on Titan',
      titleOriginal: '進撃の巨人',
      slug: 'attack-on-titan',
      synopsis: 'Devasa duvarlarin arkasinda yasayan insanlik, titanlar olarak bilinen dev yaratiklar tarafindan tehdit edilmektedir. Genç Eren Yeager, insanligin ozgurlugu icin savasa atilir.',
      coverImage: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
      bannerImage: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
      type: 'tv' as const,
      status: 'completed' as const,
      releaseYear: 2013,
      studio: 'Wit Studio / MAPPA',
      genres: ['Aksiyon', 'Dram', 'Fantezi', 'Gerilim'],
      rating: 9.1,
      totalEpisodes: 5,
    },
    {
      title: 'Demon Slayer',
      titleOriginal: '鬼滅の刃',
      slug: 'demon-slayer',
      synopsis: 'Ailesi iblisler tarafindan katledilen Tanjiro, iblise donen kiz kardesini kurtarmak icin iblis avcisi olur ve tehlikeli bir yolculuga cikar.',
      coverImage: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
      bannerImage: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
      type: 'tv' as const,
      status: 'completed' as const,
      releaseYear: 2019,
      studio: 'ufotable',
      genres: ['Aksiyon', 'Fantezi', 'Dogaustu'],
      rating: 8.9,
      totalEpisodes: 4,
    },
    {
      title: 'Jujutsu Kaisen',
      titleOriginal: '呪術廻戦',
      slug: 'jujutsu-kaisen',
      synopsis: 'Yuji Itadori, guclu bir laneti yuttuktan sonra bunu kontrol etmeyi ogrenmek icin Tokyo Jujutsu Lisesine katilir ve lanetli ruhlarla savasan buyuculerin dunyasina adim atar.',
      coverImage: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg',
      bannerImage: 'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg',
      type: 'tv' as const,
      status: 'airing' as const,
      releaseYear: 2020,
      studio: 'MAPPA',
      genres: ['Aksiyon', 'Fantezi', 'Okul'],
      rating: 8.8,
      totalEpisodes: 4,
    },
    {
      title: 'One Piece',
      titleOriginal: 'ワンピース',
      slug: 'one-piece',
      synopsis: 'Monkey D. Luffy, Korsan Krali olmak ve One Piece hazinesini bulmak icin murettebatiyla birlikte Grand Line\'a yelken acar.',
      coverImage: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg',
      bannerImage: 'https://cdn.myanimelist.net/images/anime/6/73245l.jpg',
      type: 'tv' as const,
      status: 'airing' as const,
      releaseYear: 1999,
      studio: 'Toei Animation',
      genres: ['Aksiyon', 'Macera', 'Komedi', 'Fantezi'],
      rating: 8.7,
      totalEpisodes: 5,
    },
    {
      title: 'Naruto',
      titleOriginal: 'ナルト',
      slug: 'naruto',
      synopsis: 'Uzumaki Naruto, icinde guclu bir iblis tilki barindiran genc bir ninja. Amaci koyunun en guclu ninjasi olan Hokage olmaktir.',
      coverImage: 'https://cdn.myanimelist.net/images/anime/13/17405.jpg',
      bannerImage: 'https://cdn.myanimelist.net/images/anime/13/17405l.jpg',
      type: 'tv' as const,
      status: 'completed' as const,
      releaseYear: 2002,
      studio: 'Pierrot',
      genres: ['Aksiyon', 'Macera', 'Komedi', 'Dogaustu'],
      rating: 8.4,
      totalEpisodes: 3,
    },
  ];

  const mockVideoUrls = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  ];

  const episodeTitles: Record<string, string[]> = {
    'attack-on-titan': [
      'Dusmana Dogru',
      'O Gun',
      'Isaretin Parlakligi',
      'Ilk Savas',
      'Celic Avcisi',
    ],
    'demon-slayer': [
      'Zalimlik',
      'Egitmeni Sahibata Urokodaki',
      'Sabun Kokusu',
      'Son Secim',
    ],
    'jujutsu-kaisen': [
      'Ryomen Sukuna',
      'Kendine Has',
      'Demir Kiz',
      'Lanet Rahmi',
    ],
    'one-piece': [
      'Ben Luffy! Korsan Krali Olacak Adam!',
      'Buyuk Kilicli Korsan Avcisi Zoro',
      'Morgan ve Sevimli Oglu Helmeppo',
      'Lutfinin Gecmisi! Kizil Sacli Shanks',
      'Korkunc Bir Guc! Kaptan Buggy',
    ],
    'naruto': [
      'Uzumaki Naruto Cikiyor!',
      'Konohamaru mi? Ben mi?',
      'Sasuke ve Sakura: Arkadaslar mi Dusmanlar mi?',
    ],
  };

  for (const data of animeData) {
    const anime = await prisma.anime.upsert({
      where: { slug: data.slug },
      update: {},
      create: data,
    });

    // Sezon olustur
    const season = await prisma.season.upsert({
      where: { animeId_number: { animeId: anime.id, number: 1 } },
      update: {},
      create: {
        animeId: anime.id,
        number: 1,
        title: 'Sezon 1',
      },
    });

    // Bolumleri olustur
    const titles = episodeTitles[data.slug] || [];
    for (let i = 0; i < titles.length; i++) {
      await prisma.episode.upsert({
        where: { seasonId_number: { seasonId: season.id, number: i + 1 } },
        update: {},
        create: {
          seasonId: season.id,
          animeId: anime.id,
          number: i + 1,
          title: titles[i],
          synopsis: `${data.title} - Sezon 1, Bolum ${i + 1}: ${titles[i]}`,
          duration: 1440, // 24 dakika
          videoUrl: mockVideoUrls[i % mockVideoUrls.length],
          thumbnailUrl: data.coverImage,
          releaseDate: new Date(data.releaseYear, 0, 1 + i * 7),
        },
      });
    }
  }

  console.log('Animeler ve bolumler olusturuldu');

  // Rozetler olustur
  const badges = [
    { name: 'Ilk Adim', description: 'Ilk bolumunu izle', icon: '🎬', condition: 'first_episode', xpReward: 50 },
    { name: 'Maraton Kosucu', description: 'Bir gunde 10 bolum izle', icon: '🏃', condition: 'marathon_10', xpReward: 200 },
    { name: 'Yorum Ustasi', description: '50 yorum yaz', icon: '💬', condition: 'comments_50', xpReward: 150 },
    { name: 'Sosyal Kelebek', description: '10 arkadas edin', icon: '🦋', condition: 'friends_10', xpReward: 100 },
    { name: 'Otaku', description: '100 bolum izle', icon: '📺', condition: 'episodes_100', xpReward: 300 },
    { name: 'Koleksiyoncu', description: '10 anime tamamla', icon: '🏆', condition: 'anime_complete_10', xpReward: 500 },
    { name: 'Erken Kus', description: 'Platforma ilk 1000 kisi icerisinde katil', icon: '🌅', condition: 'early_bird', xpReward: 100 },
  ];

  for (const badge of badges) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge,
    });
  }

  console.log('Rozetler olusturuldu');

  // Kullanicilara rozet ver
  const firstBadge = await prisma.badge.findUnique({ where: { name: 'Ilk Adim' } });
  const otakuBadge = await prisma.badge.findUnique({ where: { name: 'Otaku' } });

  if (firstBadge) {
    await prisma.userBadge.upsert({
      where: { userId_badgeId: { userId: user1.id, badgeId: firstBadge.id } },
      update: {},
      create: { userId: user1.id, badgeId: firstBadge.id },
    });
    await prisma.userBadge.upsert({
      where: { userId_badgeId: { userId: user2.id, badgeId: firstBadge.id } },
      update: {},
      create: { userId: user2.id, badgeId: firstBadge.id },
    });
  }

  if (otakuBadge) {
    await prisma.userBadge.upsert({
      where: { userId_badgeId: { userId: user1.id, badgeId: otakuBadge.id } },
      update: {},
      create: { userId: user1.id, badgeId: otakuBadge.id },
    });
  }

  // Ornek izleme ilerlemesi
  const aotAnime = await prisma.anime.findUnique({ where: { slug: 'attack-on-titan' } });
  if (aotAnime) {
    const episodes = await prisma.episode.findMany({
      where: { animeId: aotAnime.id },
      orderBy: { number: 'asc' },
      take: 3,
    });

    for (let i = 0; i < episodes.length; i++) {
      await prisma.watchProgress.upsert({
        where: { userId_episodeId: { userId: user1.id, episodeId: episodes[i].id } },
        update: {},
        create: {
          userId: user1.id,
          episodeId: episodes[i].id,
          animeId: aotAnime.id,
          currentTime: i < 2 ? 1440 : 720,
          duration: 1440,
          percentage: i < 2 ? 100 : 50,
          completed: i < 2,
          lastWatchedAt: new Date(Date.now() - (2 - i) * 86400000),
        },
      });
    }
  }

  // Ornek yorumlar
  const demonSlayer = await prisma.anime.findUnique({ where: { slug: 'demon-slayer' } });
  if (demonSlayer) {
    const ep1 = await prisma.episode.findFirst({
      where: { animeId: demonSlayer.id, number: 1 },
    });

    if (ep1) {
      await prisma.comment.create({
        data: {
          userId: user1.id,
          episodeId: ep1.id,
          content: 'Bu anime inanilmaz! Animasyon kalitesi muhtesem.',
        },
      });
      await prisma.comment.create({
        data: {
          userId: user2.id,
          episodeId: ep1.id,
          content: 'Tanjironun kararliligi cok etkileyici. Kesinlikle izlenmeli!',
        },
      });
      await prisma.comment.create({
        data: {
          userId: admin.id,
          episodeId: ep1.id,
          content: 'ufotable studyosunun animasyonu bir baska seviye.',
          spoiler: false,
        },
      });
    }
  }

  console.log('Ornek veriler olusturuldu');
  console.log('---');
  console.log('Giris bilgileri:');
  console.log('  Admin: admin@aniverse.com / password123');
  console.log('  Kullanici 1: animefan@aniverse.com / password123');
  console.log('  Kullanici 2: otaku@aniverse.com / password123');
  console.log('---');
  console.log('Seed islemi basariyla tamamlandi!');
}

main()
  .catch((e) => {
    console.error('Seed hatasi:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
