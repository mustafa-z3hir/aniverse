'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';
import { setToken } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: '',
    username: '',
    password: '',
    displayName: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await apiClient.post<{ token: string }>('/auth/register', form);
      if (res.success && res.data) {
        setToken(res.data.token);
        router.push('/');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Kayit basarisiz';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="bg-primary-light rounded-2xl p-8 border border-secondary">
          <h1 className="text-3xl font-bold text-center mb-2">Kayit Ol</h1>
          <p className="text-slate-400 text-center mb-8">
            AniVerse ailesine katil
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-slate-300 mb-2">
                Gorunen Ad
              </label>
              <input
                id="displayName"
                name="displayName"
                type="text"
                value={form.displayName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-secondary border border-secondary rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
                placeholder="Anime Sever"
              />
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2">
                Kullanici Adi
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-secondary border border-secondary rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
                placeholder="animefan42"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                E-posta
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-secondary border border-secondary rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
                placeholder="ornek@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                Sifre
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-secondary border border-secondary rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
                placeholder="En az 6 karakter"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent-hover text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Kayit yapiliyor...' : 'Kayit Ol'}
            </button>
          </form>

          <p className="text-center text-slate-400 mt-6">
            Zaten hesabiniz var mi?{' '}
            <a href="/login" className="text-accent hover:underline">
              Giris Yap
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
