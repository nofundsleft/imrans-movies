import { getTVDetails, getSeasonDetails, IMG_BASE } from '@/lib/tmdb';
import Image from 'next/image';
import Link from 'next/link';
import SeasonSelector from '@/components/SeasonSelector';
import { notFound } from 'next/navigation';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props) {
  try {
    const show = await getTVDetails(params.id);
    return {
      title: `${show.name} — Imran's Movies`,
      description: show.overview,
    };
  } catch {
    return { title: "Imran's Movies" };
  }
}

export default async function TVPage({ params }: Props) {
  let show;
  try {
    show = await getTVDetails(params.id);
  } catch {
    notFound();
  }

  const validSeasons = (show.seasons ?? []).filter((s) => s.season_number > 0);
  const firstSeason = validSeasons[0];
  const year = show.first_air_date ? show.first_air_date.slice(0, 4) : null;

  // Pre-fetch first season's episodes server-side
  let initialEpisodes: Awaited<ReturnType<typeof getSeasonDetails>>['episodes'] = [];
  if (firstSeason) {
    try {
      const seasonData = await getSeasonDetails(params.id, firstSeason.season_number);
      initialEpisodes = seasonData.episodes ?? [];
    } catch {
      // fallback to empty — SeasonSelector will show numbered list
    }
  }

  return (
    <div className="min-h-screen">
      {/* Backdrop */}
      <div className="relative h-56 md:h-72 w-full overflow-hidden">
        {show.backdrop_path ? (
          <Image
            src={`${IMG_BASE}/original${show.backdrop_path}`}
            alt={show.name}
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-cinema-card" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-cinema-bg" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 -mt-16 relative pb-16">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gold transition-colors font-dm text-sm mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Home
        </Link>

        {/* Header row */}
        <div className="flex gap-5 md:gap-8 mb-8">
          {/* Poster */}
          {show.poster_path && (
            <div className="hidden sm:block shrink-0 w-36 md:w-48 rounded-xl overflow-hidden border border-cinema-border shadow-2xl shadow-black/60 self-start">
              <Image
                src={`${IMG_BASE}/w342${show.poster_path}`}
                alt={show.name}
                width={192}
                height={288}
                className="w-full h-auto block"
              />
            </div>
          )}

          {/* Info */}
          <div className="flex-1 min-w-0 pt-2">
            <h1 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white leading-none mb-1">
              {show.name}
            </h1>

            {show.tagline && (
              <p className="text-gold font-dm italic text-sm md:text-base mt-1 mb-3 opacity-80">
                {show.tagline}
              </p>
            )}

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mt-3 mb-4 items-center">
              {show.vote_average > 0 && (
                <span className="bg-gold text-black font-bebas text-base px-3 py-1 rounded-md">
                  ★ {show.vote_average.toFixed(1)}
                </span>
              )}
              {year && (
                <span className="text-gray-400 font-dm text-sm bg-cinema-card border border-cinema-border px-3 py-1 rounded-md">
                  {year}
                </span>
              )}
              {validSeasons.length > 0 && (
                <span className="text-gray-400 font-dm text-sm bg-cinema-card border border-cinema-border px-3 py-1 rounded-md">
                  {validSeasons.length} Season{validSeasons.length !== 1 ? 's' : ''}
                </span>
              )}
              {show.status && (
                <span
                  className={`font-dm text-sm px-3 py-1 rounded-md border ${
                    show.status === 'Returning Series'
                      ? 'text-green-400 border-green-400/30 bg-green-400/5'
                      : show.status === 'Ended'
                      ? 'text-gray-400 border-cinema-border bg-cinema-card'
                      : 'text-gray-400 border-cinema-border bg-cinema-card'
                  }`}
                >
                  {show.status}
                </span>
              )}
            </div>

            {/* Genres */}
            {show.genres && show.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {show.genres.map((g) => (
                  <span
                    key={g.id}
                    className="text-xs font-dm text-gray-300 border border-cinema-border px-3 py-1 rounded-full"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            {show.overview && (
              <p className="text-gray-300 font-dm text-sm md:text-base leading-relaxed max-w-2xl">
                {show.overview}
              </p>
            )}
          </div>
        </div>

        {/* Player + Season/Episode Selector */}
        {validSeasons.length > 0 ? (
          <div className="rounded-xl overflow-hidden border border-cinema-border shadow-2xl shadow-black/80">
            <SeasonSelector
              tvId={show.id}
              seasons={validSeasons}
              initialSeason={firstSeason.season_number}
              initialEpisode={1}
              initialEpisodes={initialEpisodes}
            />
          </div>
        ) : (
          <div className="rounded-xl overflow-hidden border border-cinema-border shadow-2xl shadow-black/80">
            <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src={`https://www.vidking.net/embed/tv/${params.id}/1/1`}
                title={show.name}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                allow="autoplay; fullscreen; picture-in-picture"
              />
            </div>
          </div>
        )}

        <p className="text-xs text-gray-700 font-dm mt-3 text-center">
          Having trouble? Try refreshing the player or use a different browser.
        </p>
      </div>
    </div>
  );
}
