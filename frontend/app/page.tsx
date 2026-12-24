import AnimeCard from '@/components/AnimeCard';
import { apiClient } from '@/lib/api';

interface Anime {
  id: string;
  title: string;
  slug: string;
  coverImage: string | null;
  type: string;
  status: string;
  rating: number;
  genres: string[];
  totalEpisodes: number | null;
}

async function getTrendingAnime(): Promise<Anime[]> {
  try {
    const res = await apiClient.get<Anime[]>('/anime?sort=rating&order=desc&limit=10');
    return res.data || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const trending = await getTrendingAnime();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Bölümü */}
      <section className="mb-12">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-accent/20 to-primary-light p-8 md:p-12">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Anime Dunyasina Hos Geldin
            </h1>
            <p className="text-lg text-slate-300 mb-6 max-w-2xl">
              Binlerce anime izle, toplulukla etkilesime gec, rozetler kazan ve
              anime deneyimini bir ust seviyeye tasi!
            </p>
            <a
              href="/anime"
              className="inline-block bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Kesfetmeye Basla
            </a>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
            <div className="w-full h-full bg-gradient-to-l from-accent to-transparent" />
          </div>
        </div>
      </section>

      {/* Trend Animeler */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-orange-400">🔥</span> Trend Animeler
          </h2>
          <a href="/anime" className="text-accent hover:text-accent-hover text-sm">
            Tumunu Gor →
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {trending.length > 0 ? (
            trending.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))
          ) : (
            <>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-secondary rounded-lg aspect-[3/4]" />
                  <div className="mt-2 bg-secondary rounded h-4 w-3/4" />
                </div>
              ))}
            </>
          )}
        </div>
      </section>

      {/* Devam Et Bolumu */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>▶️</span> Devam Et
        </h2>
        <div className="bg-primary-light rounded-xl p-6 border border-secondary">
          <p className="text-slate-400 text-center py-8">
            Izlemeye devam etmek icin{' '}
            <a href="/login" className="text-accent hover:underline">
              giris yapin
            </a>
          </p>
        </div>
      </section>

      {/* Yeni Eklenenler */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>⭐</span> Yeni Eklenenler
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {trending.slice(0, 5).map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>
    </div>
  );
}
