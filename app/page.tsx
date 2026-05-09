import { getTrending, getPopular, Movie, TVShow } from '@/lib/tmdb';
import HeroBanner from '@/components/HeroBanner';
import MediaGrid from '@/components/MediaGrid';
import SearchBar from '@/components/SearchBar';

export default async function HomePage() {
  const [trendingMovies, trendingTV, popularTV] = await Promise.all([
    getTrending('movie'),
    getTrending('tv'),
    getPopular('tv'),
  ]);

  const featuredMovie = trendingMovies.results[0] as Movie;
  const movies = trendingMovies.results as Movie[];
  const tvShows = (popularTV.results as TVShow[]).length
    ? (popularTV.results as TVShow[])
    : (trendingTV.results as TVShow[]);

  return (
    <>
      <HeroBanner item={featuredMovie} type="movie" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        <SearchBar />

        <div className="mt-2 space-y-2">
          <MediaGrid title="TRENDING MOVIES" items={movies} type="movie" />
          <MediaGrid title="POPULAR TV SHOWS" items={tvShows} type="tv" />
        </div>
      </div>
    </>
  );
}
