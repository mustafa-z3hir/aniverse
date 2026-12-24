'use client';

import { useState } from 'react';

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

interface EpisodeListProps {
  seasons: Season[];
  animeId: string;
}

export default function EpisodeList({ seasons, animeId }: EpisodeListProps) {
  const [activeSeason, setActiveSeason] = useState(0);

  if (seasons.length === 0) {
    return (
      <div className="bg-primary-light rounded-xl p-8 border border-secondary text-center">
        <p className="text-slate-400">Henuz bolum eklenmemis</p>
      </div>
    );
  }

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    return `${mins} dk`;
  };

  return (
    <div>
      {/* Sezon Tablari */}
      {seasons.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {seasons.map((season, idx) => (
            <button
              key={season.id}
              onClick={() => setActiveSeason(idx)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                idx === activeSeason
                  ? 'bg-accent text-white'
                  : 'bg-secondary text-slate-400 hover:text-white'
              }`}
            >
              {season.title || `Sezon ${season.number}`}
            </button>
          ))}
        </div>
      )}

      {/* Bolum Listesi */}
      <div className="space-y-2">
        {seasons[activeSeason]?.episodes.map((episode) => (
          <a
            key={episode.id}
            href={`/watch/${animeId}/${episode.id}`}
            className="flex items-center gap-4 p-4 bg-primary-light rounded-lg border border-secondary hover:border-accent/50 transition-colors group"
          >
            {/* Bolum numarasi */}
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-sm font-bold group-hover:bg-accent/20 transition-colors">
              {episode.number}
            </div>

            {/* Bilgi */}
            <div className="flex-1 min-w-0">
              <h4 className="font-medium truncate group-hover:text-accent transition-colors">
                {episode.title}
              </h4>
              <div className="flex items-center gap-3 text-sm text-slate-400 mt-1">
                {episode.duration && <span>{formatDuration(episode.duration)}</span>}
                {episode.releaseDate && (
                  <span>{new Date(episode.releaseDate).toLocaleDateString('tr-TR')}</span>
                )}
              </div>
            </div>

            {/* Oynat ikonu */}
            <div className="text-slate-400 group-hover:text-accent transition-colors text-lg">
              ▶
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
