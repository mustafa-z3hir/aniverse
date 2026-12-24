'use client';

import VideoPlayer from '@/components/VideoPlayer';
import CommentList from '@/components/CommentList';
import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';

interface WatchPageProps {
  params: { animeId: string; episodeId: string };
}

interface EpisodeData {
  id: string;
  number: number;
  title: string;
  synopsis: string | null;
  duration: number | null;
  videoUrl: string;
  animeId: string;
  animeTitle: string;
  nextEpisodeId: string | null;
  prevEpisodeId: string | null;
}

export default function WatchPage({ params }: WatchPageProps) {
  const [episode, setEpisode] = useState<EpisodeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEpisode() {
      try {
        const res = await apiClient.get(`/episode/${params.episodeId}`);
        if (res.data) {
          setEpisode(res.data as EpisodeData);
        }
      } catch (err) {
        console.error('Bolum yuklenemedi:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchEpisode();
  }, [params.episodeId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent" />
      </div>
    );
  }

  if (!episode) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-slate-400 text-lg">Bolum bulunamadi</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Ust bilgi */}
      <div className="px-4 py-3 flex items-center gap-4 border-b border-secondary">
        <a
          href={`/anime/${params.animeId}`}
          className="text-slate-400 hover:text-white transition-colors"
        >
          ← Geri
        </a>
        <h1 className="text-lg font-medium truncate">
          {episode.animeTitle} - Bolum {episode.number}: {episode.title}
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Video + Alt bilgi */}
        <div className="flex-1">
          <VideoPlayer
            videoUrl={episode.videoUrl}
            episodeId={episode.id}
            animeId={params.animeId}
            nextEpisodeId={episode.nextEpisodeId}
          />

          {/* Bolum bilgileri */}
          <div className="p-4">
            <h2 className="text-xl font-bold mb-2">
              Bolum {episode.number}: {episode.title}
            </h2>
            {episode.synopsis && (
              <p className="text-slate-400 text-sm">{episode.synopsis}</p>
            )}

            {/* Navigasyon */}
            <div className="flex gap-3 mt-4">
              {episode.prevEpisodeId && (
                <a
                  href={`/watch/${params.animeId}/${episode.prevEpisodeId}`}
                  className="bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  ← Onceki Bolum
                </a>
              )}
              {episode.nextEpisodeId && (
                <a
                  href={`/watch/${params.animeId}/${episode.nextEpisodeId}`}
                  className="bg-accent hover:bg-accent-hover px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  Sonraki Bolum →
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Yorum Sidebar */}
        <div className="w-full lg:w-96 border-l border-secondary">
          <div className="p-4 border-b border-secondary">
            <h3 className="font-bold">Yorumlar</h3>
          </div>
          <div className="p-4 max-h-[600px] overflow-y-auto">
            <CommentList episodeId={episode.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
