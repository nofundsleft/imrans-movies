'use client';

import { useState } from 'react';
import type { Season, Episode } from '@/lib/tmdb';

interface Props {
  tvId: number;
  seasons: Season[];
  initialSeason: number;
  initialEpisode: number;
  initialEpisodes: Episode[];
}

export default function SeasonSelector({
  tvId,
  seasons,
  initialSeason,
  initialEpisode,
  initialEpisodes,
}: Props) {
  const [selectedSeason, setSelectedSeason] = useState(initialSeason);
  const [selectedEpisode, setSelectedEpisode] = useState(initialEpisode);
  const [episodes, setEpisodes] = useState<Episode[]>(initialEpisodes);
  const [loadingEps, setLoadingEps] = useState(false);
  const [playerSrc, setPlayerSrc] = useState(
    `https://www.vidking.net/embed/tv/${tvId}/${initialSeason}/${initialEpisode}`
  );

  const handleSeasonChange = async (seasonNum: number) => {
    setSelectedSeason(seasonNum);
    setLoadingEps(true);
    try {
      const res = await fetch(`/api/tv/${tvId}/season/${seasonNum}`);
      if (!res.ok) throw new Error('fetch failed');
      const data = await res.json();
      setEpisodes(data.episodes ?? []);
      setSelectedEpisode(1);
    } catch {
      setEpisodes([]);
    } finally {
      setLoadingEps(false);
    }
  };

  const loadEpisode = () => {
    setPlayerSrc(
      `https://www.vidking.net/embed/tv/${tvId}/${selectedSeason}/${selectedEpisode}`
    );
  };

  // Build fallback episode list when API has no data
  const episodeOptions =
    episodes.length > 0
      ? episodes
      : Array.from({ length: 20 }, (_, i) => ({
          id: i + 1,
          episode_number: i + 1,
          name: `Episode ${i + 1}`,
          overview: '',
          air_date: '',
          still_path: null,
        }));

  return (
    <div>
      {/* Player */}
      <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
        <iframe
          src={playerSrc}
          title="TV Player"
          className="absolute inset-0 w-full h-full"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture"
        />
      </div>

      {/* Controls */}
      <div className="bg-cinema-surface border-t border-cinema-border p-4 md:p-5">
        <p className="font-bebas text-xs text-gray-500 tracking-[0.3em] mb-4">SELECT EPISODE</p>
        <div className="flex flex-wrap gap-3 items-end">
          {/* Season */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-gray-500 font-dm uppercase tracking-wider">Season</label>
            <select
              value={selectedSeason}
              onChange={(e) => handleSeasonChange(Number(e.target.value))}
              className="bg-cinema-bg border border-cinema-border text-white px-4 py-2.5 rounded-lg outline-none focus:border-gold/60 cursor-pointer font-dm text-sm min-w-[160px] transition-colors"
            >
              {seasons.map((s) => (
                <option key={s.season_number} value={s.season_number}>
                  {s.name || `Season ${s.season_number}`}
                </option>
              ))}
            </select>
          </div>

          {/* Episode */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-gray-500 font-dm uppercase tracking-wider">Episode</label>
            <select
              value={selectedEpisode}
              onChange={(e) => setSelectedEpisode(Number(e.target.value))}
              disabled={loadingEps}
              className="bg-cinema-bg border border-cinema-border text-white px-4 py-2.5 rounded-lg outline-none focus:border-gold/60 cursor-pointer font-dm text-sm min-w-[220px] disabled:opacity-40 transition-colors"
            >
              {loadingEps ? (
                <option>Loading episodes…</option>
              ) : (
                episodeOptions.map((ep) => (
                  <option key={ep.episode_number} value={ep.episode_number}>
                    E{String(ep.episode_number).padStart(2, '0')}: {ep.name}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Load button */}
          <button
            onClick={loadEpisode}
            className="flex items-center gap-2 bg-gold text-black font-bebas text-lg px-7 py-2.5 rounded-lg hover:bg-gold/85 active:scale-95 transition-all tracking-wider shadow-md shadow-gold/20"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            LOAD EPISODE
          </button>
        </div>

        {/* Current playing info */}
        <p className="text-xs text-gray-600 font-dm mt-3">
          Now playing: Season {selectedSeason}, Episode {selectedEpisode}
        </p>
      </div>
    </div>
  );
}
