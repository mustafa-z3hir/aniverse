'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { getToken, removeToken } from '@/lib/auth';

export default function Navbar() {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const token = typeof window !== 'undefined' ? getToken() : null;

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    removeToken();
    window.location.href = '/';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-accent">🎬</span>
            <span>AniVerse</span>
          </a>

          {/* Desktop Navigasyon */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="/"
              className={`text-sm transition-colors ${
                isActive('/') ? 'text-accent' : 'text-slate-300 hover:text-white'
              }`}
            >
              Anasayfa
            </a>
            <a
              href="/anime"
              className={`text-sm transition-colors ${
                pathname?.startsWith('/anime') ? 'text-accent' : 'text-slate-300 hover:text-white'
              }`}
            >
              Kesfet
            </a>
          </div>

          {/* Arama */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Anime ara..."
                className="w-full px-4 py-2 pl-10 bg-secondary border border-secondary rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500">
                🔍
              </span>
            </div>
          </div>

          {/* Kullanici Alani */}
          <div className="flex items-center gap-3">
            {token ? (
              <>
                <a
                  href="/profile/me"
                  className="text-slate-300 hover:text-white transition-colors text-sm"
                >
                  👤 Profil
                </a>
                <button
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-red-400 transition-colors text-sm"
                >
                  Cikis
                </button>
              </>
            ) : (
              <>
                <a
                  href="/login"
                  className="text-slate-300 hover:text-white transition-colors text-sm"
                >
                  Giris
                </a>
                <a
                  href="/register"
                  className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Kayit Ol
                </a>
              </>
            )}

            {/* Mobil Menu Butonu */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden text-slate-300 hover:text-white"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobil Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-secondary py-4 space-y-3">
            <a href="/" className="block text-slate-300 hover:text-white py-2">
              Anasayfa
            </a>
            <a href="/anime" className="block text-slate-300 hover:text-white py-2">
              Kesfet
            </a>
            <input
              type="text"
              placeholder="Anime ara..."
              className="w-full px-4 py-2 bg-secondary rounded-lg text-sm text-white placeholder-slate-500"
            />
          </div>
        )}
      </div>
    </nav>
  );
}
