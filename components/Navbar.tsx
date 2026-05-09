'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<'movie' | 'tv'>('movie');
  const [open, setOpen] = useState(false);

  const isHome = pathname === '/';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}&type=${type}`);
    setQuery('');
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 to-transparent backdrop-blur-sm border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="font-bebas text-2xl text-gold tracking-widest shrink-0 hover:text-gold/80 transition-colors"
        >
          IMRAN&apos;S MOVIES
        </Link>

        <div className="ml-auto flex items-center gap-3">
          {/* Desktop search — hidden on home since hero has one */}
          {!isHome && (
            <form onSubmit={handleSearch} className="hidden sm:flex items-center gap-2">
              <div className="flex bg-cinema-card border border-cinema-border rounded-lg overflow-hidden focus-within:border-gold/50 transition-colors">
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as 'movie' | 'tv')}
                  className="bg-transparent text-gray-300 text-sm px-3 py-2 border-r border-cinema-border outline-none cursor-pointer"
                >
                  <option value="movie">Movies</option>
                  <option value="tv">TV</option>
                </select>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search…"
                  className="bg-transparent text-white text-sm px-3 py-2 outline-none placeholder:text-gray-600 w-44"
                />
              </div>
              <button
                type="submit"
                className="bg-gold text-black font-bebas text-base px-4 py-2 rounded-lg hover:bg-gold/80 transition-colors tracking-wider"
              >
                GO
              </button>
            </form>
          )}

          {/* Mobile search toggle (always available) */}
          <button
            onClick={() => setOpen(!open)}
            className="sm:hidden text-gray-400 hover:text-white p-2"
            aria-label="Toggle search"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile search drawer */}
      {open && (
        <div className="sm:hidden bg-cinema-card border-t border-cinema-border px-4 py-3">
          <form onSubmit={handleSearch} className="flex gap-2">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'movie' | 'tv')}
              className="bg-cinema-bg border border-cinema-border text-white text-sm px-2 py-2 rounded outline-none"
            >
              <option value="movie">Movies</option>
              <option value="tv">TV</option>
            </select>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              autoFocus
              className="flex-1 bg-cinema-bg border border-cinema-border text-white text-sm px-3 py-2 rounded outline-none placeholder:text-gray-600 focus:border-gold/50"
            />
            <button
              type="submit"
              className="bg-gold text-black font-bebas text-base px-4 py-2 rounded tracking-wider"
            >
              GO
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
