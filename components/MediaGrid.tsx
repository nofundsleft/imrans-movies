import { Movie, TVShow, getTitle, getYear } from '@/lib/tmdb';
import MediaCard from './MediaCard';

interface Props {
  title: string;
  items: (Movie | TVShow)[];
  type: 'movie' | 'tv';
}

export default function MediaGrid({ title, items, type }: Props) {
  if (!items.length) return null;

  return (
    <section className="py-8">
      <h2 className="font-bebas text-3xl md:text-4xl text-white mb-5 tracking-wider flex items-center gap-3">
        <span className="w-1 h-8 bg-gold rounded-full inline-block" />
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {items.slice(0, 18).map((item) => (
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
    </section>
  );
}
