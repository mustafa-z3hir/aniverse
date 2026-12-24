interface AnimeCardProps {
  anime: {
    id: string;
    title: string;
    coverImage: string | null;
    rating: number;
    type: string;
    genres: string[];
    totalEpisodes: number | null;
  };
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  return (
    <a href={`/anime/${anime.id}`} className="block anime-card">
      <div className="relative bg-secondary rounded-lg overflow-hidden aspect-[3/4]">
        {anime.coverImage ? (
          <img
            src={anime.coverImage}
            alt={anime.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl bg-primary-light">
            🎬
          </div>
        )}

        {/* Puan badge */}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-xs px-2 py-1 rounded-full flex items-center gap-1">
          <span className="text-yellow-400">⭐</span>
          <span>{anime.rating.toFixed(1)}</span>
        </div>

        {/* Alt gradient */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-8">
          <p className="text-sm font-medium line-clamp-2">{anime.title}</p>
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
            <span className="uppercase">{anime.type}</span>
            {anime.totalEpisodes && <span>• {anime.totalEpisodes} Bolum</span>}
          </div>
        </div>
      </div>
    </a>
  );
}
