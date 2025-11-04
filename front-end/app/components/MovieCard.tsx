'use client';

import Link from 'next/link';
import { FaStar } from 'react-icons/fa';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
}

interface MovieCardProps {
  movie: Movie;
  showSaveButton?: boolean;
  onSave?: (movie: Movie) => void;
}

export default function MovieCard({ movie, showSaveButton = false, onSave }: MovieCardProps) {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : `https://via.placeholder.com/300x450/1e1e1e/ffffff?text=${encodeURIComponent(movie.title)}`;

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onSave) {
      onSave(movie);
    }
  };

  return (
    <div className="bg-secondary rounded-lg cinema-border overflow-hidden hover-glow transition-all duration-300 group relative h-full flex flex-col">
      <Link href={`/movies/${movie.id}`} className="flex-grow flex flex-col">
        <div className="relative h-80 overflow-hidden flex-shrink-0">
          <img
            src={imageUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          <div className="absolute top-3 right-3 bg-primary bg-opacity-90 rounded-full px-2 py-1 flex items-center space-x-1">
            <FaStar className="text-gold text-sm" />
            <span className="text-light text-sm font-semibold">
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-semibold text-light mb-2 line-clamp-2 group-hover:text-gold transition-colors">
            {movie.title}
          </h3>
          
          <p className="text-muted text-sm mb-3">
            {new Date(movie.release_date).getFullYear()}
          </p>
          
          <p className="text-muted text-sm line-clamp-3 flex-grow">
            {movie.overview}
          </p>
        </div>
      </Link>
    </div>
  );
}