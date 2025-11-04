'use client';

import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import MovieCard from '../../components/MovieCard';
import { FaHeart } from 'react-icons/fa';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
}

export default function FavoritesPage() {
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const cookieResponse = await fetch('/api/cookie');
        const cookieData = await cookieResponse.json();
        
        if (!cookieData.loggedIn) {
          setLoading(false);
          return;
        }
        
        setUserId(cookieData.userId);
        
        const favResponse = await fetch(`/api/favorites?userId=${cookieData.userId}`);
        const favData = await favResponse.json();
        
        if (!favData.success || favData.data.length === 0) {
          setLoading(false);
          return;
        }
        
        const moviePromises = favData.data.map(async (movieId: number) => {
          const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieId}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`
          );
          
          if (response.ok) {
            return await response.json();
          }
          return null;
        });
        
        const movies = await Promise.all(moviePromises);
        const validMovies = movies.filter(movie => movie !== null);
        setFavoriteMovies(validMovies);
        
      } catch (error) {
        console.error('Error loading favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="bg-secondary rounded-lg cinema-border p-12 text-center cinema-glow">
            <p className="text-muted text-xl">Loading your favorites...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="min-h-screen bg-primary">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="bg-secondary rounded-lg cinema-border p-12 text-center cinema-glow">
            <FaHeart className="text-6xl text-muted mb-4 mx-auto" />
            <h2 className="text-2xl font-bold text-light mb-4">Login Required</h2>
            <p className="text-muted mb-6">
              Please log in to view your favorite movies
            </p>
            <a 
              href="/auth/login" 
              className="bg-accent text-light px-6 py-3 rounded-lg hover:bg-opacity-90"
            >
              Log In
            </a>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-2 flex items-center">
            <FaHeart className="text-accent mr-3" />
            My Favorite Movies
          </h1>
          <p className="text-muted text-lg">
            {favoriteMovies.length} movie{favoriteMovies.length !== 1 ? 's' : ''} in favorites
          </p>
        </div>

        {favoriteMovies.length === 0 ? (
          <div className="bg-secondary rounded-lg cinema-border p-12 text-center cinema-glow">
            <FaHeart className="text-6xl text-muted mb-4 mx-auto" />
            <h2 className="text-2xl font-bold text-light mb-4">No Favorite Movies</h2>
            <p className="text-muted mb-6">
              Add movies to your favorites to see them here!
            </p>
            <a 
              href="/movies" 
              className="bg-accent text-light px-6 py-3 rounded-lg hover:bg-opacity-90"
            >
              Browse Movies
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}