'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<'movie' | 'tv'>('movie');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}&type=${type}`);
  };

  return (
    <div className="py-8 -mt-6 relative z-10">
      <p className="font-bebas text-gray-500 tracking-[0.3em] text-sm text-center mb-4">
        SEARCH THE CATALOGUE
      </p>
      <form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto"
      >
        {/* Type toggle */}
        <div className="flex rounded-lg overflow-hidden border border-cinema-border shrink-0">
          <button
            type="button"
            onClick={() => setType('movie')}
            className={`px-5 py-3 font-bebas text-lg tracking-wider transition-colors ${
              type === 'movie'
                ? 'bg-gold text-black'
                : 'bg-cinema-card text-gray-400 hover:text-white'
            }`}
          >
            MOVIES
          </button>
          <button
            type="button"
            onClick={() => setType('tv')}
            className={`px-5 py-3 font-bebas text-lg tracking-wider transition-colors ${
              type === 'tv'
                ? 'bg-gold text-black'
                : 'bg-cinema-card text-gray-400 hover:text-white'
            }`}
          >
            TV
          </button>
        </div>

        {/* Input */}
        <div className="flex flex-1 bg-cinema-card border border-cinema-border rounded-lg overflow-hidden focus-within:border-gold/60 transition-colors">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${type === 'movie' ? 'movies' : 'TV shows'}…`}
            className="flex-1 bg-transparent text-white px-4 py-3 outline-none placeholder:text-gray-600 font-dm text-sm"
          />
          <button
            type="submit"
            className="bg-gold text-black font-bebas text-xl px-6 py-3 hover:bg-gold/80 active:scale-95 transition-all tracking-wider"
          >
            SEARCH
          </button>
        </div>
      </form>
    </div>
  );
}
