import Image from 'next/image';
import Link from 'next/link';
import { IMG_BASE } from '@/lib/tmdb';

interface Props {
  id: number;
  title: string;
  posterPath: string | null;
  year: string;
  rating: number;
  type: 'movie' | 'tv';
}

export default function MediaCard({ id, title, posterPath, year, rating, type }: Props) {
  return (
    <Link href={`/${type}/${id}`} className="group block">
      {/* Poster */}
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-cinema-card border border-cinema-border/60 shadow-md">
        {posterPath ? (
          <Image
            src={`${IMG_BASE}/w342${posterPath}`}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 18vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-cinema-border">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
            <span className="text-xs text-gray-700">No image</span>
          </div>
        )}

        {/* Rating badge */}
        {rating > 0 && (
          <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm text-gold font-bebas text-sm px-2 py-0.5 rounded flex items-center gap-1 leading-none">
            <span>★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
          <span className="font-bebas text-sm text-gold tracking-wider">
            {type === 'tv' ? 'WATCH SERIES' : 'WATCH FILM'}
          </span>
        </div>

        {/* Crimson border glow on hover */}
        <div className="absolute inset-0 rounded-lg ring-0 group-hover:ring-2 ring-gold/40 transition-all duration-300 pointer-events-none" />
      </div>

      {/* Meta */}
      <div className="mt-2 px-0.5">
        <h3 className="text-sm font-dm font-medium text-gray-200 truncate group-hover:text-gold transition-colors duration-200 leading-snug">
          {title}
        </h3>
        {year && <p className="text-xs text-gray-600 mt-0.5">{year}</p>}
      </div>
    </Link>
  );
}
