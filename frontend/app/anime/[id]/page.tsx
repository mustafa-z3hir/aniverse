import EpisodeList from '@/components/EpisodeList';
import CommentList from '@/components/CommentList';
import { apiClient } from '@/lib/api';
import { notFound } from 'next/navigation';

interface AnimeDetailProps {
  params: { id: string };
}

interface Season {
  id: string;
  number: number;
  title: string | null;
  episodes: {
    id: string;
    number: number;
    title: string;
    duration: number | null;
    thumbnailUrl: string | null;
    releaseDate: string | null;
  }[];
}

interface AnimeDetail {
  id: string;
  title: string;
  titleOriginal: string | null;
  slug: string;
  synopsis: string | null;
  coverImage: string | null;
  bannerImage: string | null;
  type: string;
  status: string;
  releaseYear: number | null;
  studio: string | null;
  genres: string[];
  rating: number;
  totalEpisodes: number | null;
  seasons: Season[];
}

async function getAnime(id: string): Promise<AnimeDetail | null> {
  try {
    const res = await apiClient.get<AnimeDetail>(`/anime/${id}`);
    return res.data || null;
  } catch {
    return null;
  }
}

export default async function AnimeDetailPage({ params }: AnimeDetailProps) {
  const anime = await getAnime(params.id);

  if (!anime) {
    notFound();
  }

  const statusText: Record<string, string> = {
    airing: 'Devam Ediyor',
    completed: 'Tamamlandi',
    upcoming: 'Yakinda',
  };

  const firstEpisodeId = anime.seasons[0]?.episodes[0]?.id;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Banner */}
      <div className="relative h-64 md:h-80 bg-secondary">
        {anime.bannerImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${anime.bannerImage})` }}
          />
        )}
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Anime Bilgileri */}
      <div className="px-4 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Kapak */}
          <div className="flex-shrink-0">
            <div className="w-48 h-64 bg-secondary rounded-lg overflow-hidden shadow-xl">
              {anime.coverImage && (
                <img
                  src={anime.coverImage}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Detaylar */}
          <div className="flex-1 pt-4 md:pt-20">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{anime.title}</h1>
            {anime.titleOriginal && (
              <p className="text-slate-400 mb-3">{anime.titleOriginal}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full">
                ⭐ {anime.rating.toFixed(1)}
              </span>
              <span className="bg-secondary px-3 py-1 rounded-full">
                {anime.type.toUpperCase()}
              </span>
              <span className="bg-secondary px-3 py-1 rounded-full">
                {statusText[anime.status] || anime.status}
              </span>
              {anime.totalEpisodes && (
                <span className="bg-secondary px-3 py-1 rounded-full">
                  {anime.totalEpisodes} Bolum
                </span>
              )}
              {anime.releaseYear && (
                <span className="text-slate-400">{anime.releaseYear}</span>
              )}
            </div>

            {anime.studio && (
              <p className="text-slate-400 mb-2">
                <span className="text-slate-300">Studyo:</span> {anime.studio}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-4">
              {anime.genres.map((genre) => (
                <span
                  key={genre}
                  className="text-xs bg-primary px-3 py-1 rounded-full text-slate-300 border border-secondary"
                >
                  {genre}
                </span>
              ))}
            </div>

            {anime.synopsis && (
              <p className="text-slate-300 leading-relaxed mb-6 max-w-3xl">
                {anime.synopsis}
              </p>
            )}

            <div className="flex gap-3">
              {firstEpisodeId && (
                <a
                  href={`/watch/${anime.id}/${firstEpisodeId}`}
                  className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Izlemeye Basla →
                </a>
              )}
              <button className="bg-secondary hover:bg-secondary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors border border-slate-600">
                Listeye Ekle
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bolumler */}
      <div className="px-4 mt-12">
        <h2 className="text-2xl font-bold mb-6">Bolumler</h2>
        <EpisodeList seasons={anime.seasons} animeId={anime.id} />
      </div>

      {/* Yorumlar */}
      <div className="px-4 mt-12 pb-12">
        <h2 className="text-2xl font-bold mb-6">Yorumlar</h2>
        <CommentList episodeId={firstEpisodeId || ''} />
      </div>
    </div>
  );
}
