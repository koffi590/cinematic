"use client";
import { useState, useEffect } from 'react';
import { use } from 'react'; // ← Importer use de React
import Header from '../../components/Header';
import Rating from '../../components/Rating';
import CommentSection from '../../components/CommentSection';
import { FaClock, FaLanguage, FaStar } from 'react-icons/fa';
import FavoriteButton from '@/app/components/FavoriteButton';

interface MovieDetails {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  overview: string;
  genres: { id: number; name: string }[];
  runtime: number;
  original_language: string;
  credits?: {
    crew: Array<{
      id: number;
      name: string;
      job: string;
      department: string;
    }>;
  };
}

const TMDB_API_KEY = "bf35cd1af556514782b316d5a266ad15";

export default function MovieDetail({ params }: { params: Promise<{ id: string }> }) {
  // ✅ Unwrap params avec React.use()
  const resolvedParams = use(params);
  const movieId = resolvedParams.id;

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}&language=fr-FR&append_to_response=credits`
        );

        if (!res.ok) {
          throw new Error('Film non trouvé');
        }

        const data = await res.json();
        setMovie(data);
      } catch (err) {
        setError('Film non trouvé');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="bg-secondary rounded-lg cinema-border p-12 text-center cinema-glow">
            <p className="text-muted text-xl">Chargement...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-primary">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="bg-secondary rounded-lg cinema-border p-8 text-center cinema-glow">
            <h1 className="text-2xl font-bold text-light mb-4">Film introuvable</h1>
            <p className="text-muted">Le film que vous recherchez n'existe pas.</p>
          </div>
        </main>
      </div>
    );
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : `https://via.placeholder.com/400x600/1e1e1e/ffffff?text=${encodeURIComponent(movie.title)}`;

  const director = movie.credits?.crew.find(person =>
    person.job === 'Director'
  );

  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="bg-secondary rounded-lg cinema-border p-6 md:p-8 cinema-glow mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-shrink-0 mx-auto lg:mx-0">
              <img
                src={imageUrl}
                alt={movie.title}
                className="w-64 md:w-80 h-auto rounded-lg cinema-glow"
              />
            </div>

            <div className="flex-grow">
              <h1 className="text-3xl md:text-4xl font-bold text-light mb-4">{movie.title}</h1>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <FaStar className="text-gold" />
                  <span className="text-light font-semibold">{movie.vote_average.toFixed(1)}/10</span>
                  <span className="text-muted text-sm">({movie.vote_count} votes)</span>
                </div>

                {movie.runtime && (
                  <div className="flex items-center space-x-2">
                    <FaClock className="text-gold" />
                    <span className="text-light">{movie.runtime} min</span>
                  </div>
                )}

                {movie.original_language && (
                  <div className="flex items-center space-x-2">
                    <FaLanguage className="text-gold" />
                    <span className="text-light text-sm uppercase">{movie.original_language}</span>
                  </div>
                )}

                <div className="bg-accent text-light px-3 py-1 rounded-full text-sm">
                  {new Date(movie.release_date).getFullYear()}
                </div>
              </div>

              {movie.genres && movie.genres.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-light font-semibold mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genres.map(genre => (
                      <span key={genre.id} className="bg-primary text-light px-3 py-1 rounded border border-muted text-sm">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {director && (
                <div className="mb-6">
                  <h3 className="text-light font-semibold mb-2">Réalisateur</h3>
                  <p className="text-gold">{director.name}</p>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-light font-semibold mb-2">Synopsis</h3>
                <p className="text-muted leading-relaxed">
                  {movie.overview || "Aucun synopsis disponible."}
                </p>
              </div>

              <div className="flex gap-4">
                <FavoriteButton movieId={movieId} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Rating movieId={movieId} />
          <CommentSection movieId={movieId} />
        </div>
      </main>
    </div>
  );
}