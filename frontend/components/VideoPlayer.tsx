'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api';
import { getToken } from '@/lib/auth';

interface VideoPlayerProps {
  videoUrl: string;
  episodeId: string;
  animeId: string;
  nextEpisodeId: string | null;
}

export default function VideoPlayer({ videoUrl, episodeId, animeId, nextEpisodeId }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const hideControlsTimeout = useRef<NodeJS.Timeout | null>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  const saveProgress = useCallback(async () => {
    const token = getToken();
    if (!token || !videoRef.current) return;

    try {
      await apiClient.post('/watch/progress', {
        episodeId,
        currentTime: Math.floor(videoRef.current.currentTime),
        duration: Math.floor(videoRef.current.duration || 0),
      });
    } catch {
      // Sessizce basarisiz ol
    }
  }, [episodeId]);

  useEffect(() => {
    // Her 30 saniyede ilerlemeyi kaydet
    progressInterval.current = setInterval(() => {
      if (isPlaying) {
        saveProgress();
      }
    }, 30000);

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
      saveProgress(); // Sayfa kapanirken son kayit
    };
  }, [isPlaying, saveProgress]);

  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      const video = videoRef.current;
      if (!video) return;

      switch (e.key) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          video.currentTime = Math.min(video.duration, video.currentTime + 5);
          break;
        case 'ArrowLeft':
          video.currentTime = Math.max(0, video.currentTime - 5);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'm':
        case 'M':
          toggleMute();
          break;
        case 'n':
        case 'N':
          if (nextEpisodeId) {
            window.location.href = `/watch/${animeId}/${nextEpisodeId}`;
          }
          break;
        case 'c':
        case 'C':
          setShowSubtitles((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [animeId, nextEpisodeId]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.volume = vol;
      setVolume(vol);
      setIsMuted(vol === 0);
    }
  };

  const changeSpeed = () => {
    const currentIdx = speeds.indexOf(playbackRate);
    const nextIdx = (currentIdx + 1) % speeds.length;
    const newRate = speeds[nextIdx];
    setPlaybackRate(newRate);
    if (videoRef.current) {
      videoRef.current.playbackRate = newRate;
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (hideControlsTimeout.current) {
      clearTimeout(hideControlsTimeout.current);
    }
    hideControlsTimeout.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className="relative bg-black aspect-video group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full h-full cursor-pointer"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Altyazi gostergesi (mock) */}
      {showSubtitles && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-black/80 px-4 py-2 rounded text-white text-center">
          [Altyazi aktif - ornek metin]
        </div>
      )}

      {/* Kontroller */}
      <div
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Progress bar */}
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="w-full progress-bar mb-3"
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Play/Pause */}
            <button onClick={togglePlay} className="text-white hover:text-accent transition-colors text-xl">
              {isPlaying ? '⏸' : '▶'}
            </button>

            {/* Ses */}
            <button onClick={toggleMute} className="text-white hover:text-accent transition-colors">
              {isMuted || volume === 0 ? '🔇' : '🔊'}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20 progress-bar"
            />

            {/* Zaman */}
            <span className="text-sm text-slate-300">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Hiz */}
            <button
              onClick={changeSpeed}
              className="text-sm text-white hover:text-accent transition-colors px-2 py-1 rounded bg-white/10"
            >
              {playbackRate}x
            </button>

            {/* Altyazi */}
            <button
              onClick={() => setShowSubtitles(!showSubtitles)}
              className={`text-sm transition-colors px-2 py-1 rounded ${
                showSubtitles ? 'text-accent bg-accent/20' : 'text-white hover:text-accent bg-white/10'
              }`}
            >
              CC
            </button>

            {/* Sonraki Bolum */}
            {nextEpisodeId && (
              <a
                href={`/watch/${animeId}/${nextEpisodeId}`}
                className="text-white hover:text-accent transition-colors text-lg"
                title="Sonraki Bolum"
              >
                ⏭
              </a>
            )}

            {/* Tam Ekran */}
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-accent transition-colors text-lg"
            >
              {isFullscreen ? '⛶' : '⛶'}
            </button>
          </div>
        </div>
      </div>

      {/* Buyuk Play butonu (durmus iken) */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-accent/80 hover:bg-accent rounded-full flex items-center justify-center transition-colors"
        >
          <span className="text-2xl ml-1">▶</span>
        </button>
      )}
    </div>
  );
}
