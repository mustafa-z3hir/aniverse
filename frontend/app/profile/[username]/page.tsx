'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';
import BadgeDisplay from '@/components/BadgeDisplay';

interface ProfilePageProps {
  params: { username: string };
}

interface UserStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalWatchTime: number;
  episodesWatched: number;
  animeCompleted: number;
  commentsWritten: number;
  badgeCount: number;
  streak: number;
}

interface Badge {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  earnedAt: string;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        // username ile user ID'yi cozemedigimiz icin mock data kullaniyoruz
        // Gercek uygulamada username -> userId cozumlemesi yapilir
        const statsRes = await apiClient.get(`/user/${params.username}/stats`);
        const badgesRes = await apiClient.get(`/user/${params.username}/badges`);

        if (statsRes.data) setStats(statsRes.data as UserStats);
        if (badgesRes.data) setBadges(badgesRes.data as Badge[]);
      } catch {
        // Profil yuklenemezse varsayilan degerler goster
        setStats({
          level: 1,
          xp: 0,
          xpToNextLevel: 500,
          totalWatchTime: 0,
          episodesWatched: 0,
          animeCompleted: 0,
          commentsWritten: 0,
          badgeCount: 0,
          streak: 0,
        });
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [params.username]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent" />
      </div>
    );
  }

  const xpPercentage = stats ? (stats.xp / stats.xpToNextLevel) * 100 : 0;
  const watchHours = stats ? Math.floor(stats.totalWatchTime / 3600) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Profil Baslik */}
      <div className="bg-primary-light rounded-2xl p-8 border border-secondary mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center text-4xl">
            👤
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold mb-1">{decodeURIComponent(params.username)}</h1>
            <p className="text-slate-400 mb-4">
              Seviye {stats?.level || 1} | {stats?.xp || 0} XP
            </p>

            {/* XP Bar */}
            <div className="w-full max-w-md mx-auto md:mx-0">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>{stats?.xp || 0} XP</span>
                <span>{stats?.xpToNextLevel || 500} XP</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-purple-400 rounded-full transition-all"
                  style={{ width: `${Math.min(100, xpPercentage)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Istatistikler */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Bolum Izlendi" value={stats?.episodesWatched || 0} icon="📺" />
        <StatCard label="Anime Tamamlandi" value={stats?.animeCompleted || 0} icon="✅" />
        <StatCard label="Izleme Suresi" value={`${watchHours}s`} icon="⏱️" />
        <StatCard label="Yorum Yazildi" value={stats?.commentsWritten || 0} icon="💬" />
      </div>

      {/* Rozetler */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          🏆 Rozetler
        </h2>
        {badges.length > 0 ? (
          <BadgeDisplay badges={badges} />
        ) : (
          <div className="bg-primary-light rounded-xl p-8 border border-secondary text-center">
            <p className="text-slate-400">Henuz rozet kazanilmadi</p>
            <p className="text-slate-500 text-sm mt-1">
              Anime izleyerek ve toplulukla etkilesime gecerek rozet kazan!
            </p>
          </div>
        )}
      </div>

      {/* Listeler */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          📋 Anime Listeleri
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ListCard title="Izliyorum" count={3} color="text-blue-400" />
          <ListCard title="Tamamladi" count={8} color="text-green-400" />
          <ListCard title="Izlenecek" count={5} color="text-yellow-400" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number | string; icon: string }) {
  return (
    <div className="bg-primary-light rounded-xl p-5 border border-secondary text-center">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-slate-400">{label}</div>
    </div>
  );
}

function ListCard({ title, count, color }: { title: string; count: number; color: string }) {
  return (
    <div className="bg-primary-light rounded-xl p-5 border border-secondary hover:border-accent/50 transition-colors cursor-pointer">
      <h3 className={`font-bold ${color}`}>{title}</h3>
      <p className="text-slate-400 text-sm mt-1">{count} anime</p>
    </div>
  );
}
