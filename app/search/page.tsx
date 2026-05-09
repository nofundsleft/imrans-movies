import { searchMedia, Movie, TVShow, getTitle, getYear } from '@/lib/tmdb';
import MediaCard from '@/components/MediaCard';
import Link from 'next/link';

interface Props {
  searchParams: { q?: string; type?: string };
}

export async function generateMetadata({ searchParams }: Props) {
  return {
    title: searchParams.q
      ? `"${searchParams.q}" — Imran's Movies`
      : "Search — Imran's Movies",
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const query = (searchParams.q ?? '').trim();
  const type = searchParams.type === 'tv' ? 'tv' : ('movie' as const);

  if (!query) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 pt-16 px-4 text-center">
        <p className="font-bebas text-3xl text-gray-600 tracking-wider">NO QUERY PROVIDED</p>
        <Link
          href="/"
          className="text-gold hover:underline font-dm text-sm"
        >
          ← Back to home
        </Link>
      </div>
    );
  }

  const data = await searchMedia(query, type);
  const results = data.results as (Movie | TVShow)[];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end gap-3 justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gold transition-colors font-dm text-sm mb-3"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </Link>
            <h1 className="font-bebas text-4xl md:text-5xl text-white leading-none">
              RESULTS FOR{' '}
              <span className="text-gold">&ldquo;{query}&rdquo;</span>
            </h1>
            <p className="text-gray-500 font-dm text-sm mt-2">
              {results.length} {type === 'movie' ? 'movies' : 'TV shows'} found
              {data.total_results > results.length && ` (showing ${results.length} of ${data.total_results})`}
            </p>
          </div>

          {/* Switch type */}
          <div className="flex gap-2 shrink-0">
            <Link
              href={`/search?q=${encodeURIComponent(query)}&type=movie`}
              className={`font-bebas text-base px-4 py-2 rounded-lg tracking-wider transition-colors ${
                type === 'movie'
                  ? 'bg-gold text-black'
                  : 'bg-cinema-card border border-cinema-border text-gray-400 hover:text-white'
              }`}
            >
              MOVIES
            </Link>
            <Link
              href={`/search?q=${encodeURIComponent(query)}&type=tv`}
              className={`font-bebas text-base px-4 py-2 rounded-lg tracking-wider transition-colors ${
                type === 'tv'
                  ? 'bg-gold text-black'
                  : 'bg-cinema-card border border-cinema-border text-gray-400 hover:text-white'
              }`}
            >
              TV
            </Link>
          </div>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {results.map((item) => (
              <MediaCard
                key={item.id}
                id={item.id}
                title={getTitle(item)}
                posterPath={item.poster_path}
                year={getYear(item)}
                rating={item.vote_average}
                type={type}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <svg className="w-16 h-16 text-cinema-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-bebas text-2xl text-gray-600 tracking-wider">
              NO {type === 'movie' ? 'MOVIES' : 'TV SHOWS'} FOUND
            </p>
            <p className="text-gray-600 font-dm text-sm">
              Try a different search term or switch to{' '}
              <Link
                href={`/search?q=${encodeURIComponent(query)}&type=${type === 'movie' ? 'tv' : 'movie'}`}
                className="text-gold hover:underline"
              >
                {type === 'movie' ? 'TV shows' : 'movies'}
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
