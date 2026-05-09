import Image from 'next/image';
import Link from 'next/link';
import { Movie, TVShow, IMG_BASE, getTitle } from '@/lib/tmdb';

interface Props {
  item: Movie | TVShow;
  type: 'movie' | 'tv';
}

export default function HeroBanner({ item, type }: Props) {
  const title = getTitle(item);
  const href = `/${type}/${item.id}`;

  return (
    <div className="relative h-[75vh] min-h-[480px] w-full overflow-hidden">
      {/* Backdrop image */}
      {item.backdrop_path ? (
        <Image
          src={`${IMG_BASE}/original${item.backdrop_path}`}
          alt={title}
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-cinema-card" />
      )}

      {/* Gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-cinema-bg via-cinema-bg/10 to-black/30" />

      {/* Content */}
      <div className="relative h-full flex items-end max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="max-w-xl">
          <p className="font-bebas text-gold tracking-[0.35em] text-sm mb-3 opacity-90">
            ★ FEATURED {type === 'tv' ? 'SERIES' : 'FILM'}
          </p>
          <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white leading-none mb-4 drop-shadow-lg">
            {title}
          </h1>

          {item.vote_average > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-gold text-black font-bebas text-sm px-2.5 py-1 rounded">
                ★ {item.vote_average.toFixed(1)}
              </span>
            </div>
          )}

          {item.overview && (
            <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-3 mb-7 font-dm">
              {item.overview}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <Link
              href={href}
              className="inline-flex items-center gap-2 bg-gold text-black font-bebas text-xl px-8 py-3 rounded-lg hover:bg-gold/85 active:scale-95 transition-all tracking-wider shadow-lg shadow-gold/20"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              WATCH NOW
            </Link>
            <Link
              href={href}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bebas text-xl px-8 py-3 rounded-lg hover:bg-white/20 active:scale-95 transition-all border border-white/15 tracking-wider"
            >
              MORE INFO
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
