'use client';

import { useState, useEffect } from 'react';
import Header from '../../components/Header';
import MovieCard from '../../components/MovieCard';
import { FaSave, FaSearch } from 'react-icons/fa';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
}

export default function MoviesManagement() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    loadPopularMovies();
  }, []);

  const loadPopularMovies = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/tmdb/popular-multiple?pages=4');
      const data = await response.json();
      console.log(data); // Debugging response structure
      setMovies(Array.isArray(data) ? data : []); // Ensure it's an array
    } catch (error) {
      console.error('Error loading popular movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async () => {
    if (!searchTerm.trim()) {
      loadPopularMovies();
      return;
    }
    setSearchLoading(true);
    try {
      const response = await fetch(`/api/tmdb/search?query=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();
      console.log(data); // Debugging response structure
      setMovies(Array.isArray(data.results) ? data.results : []); // Ensure it's an array
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setSearchLoading(false);
    }
  };

  const saveMovie = async (movie: Movie) => {
    try {
      const response = await fetch('/api/movies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movie),
      });

      if (response.ok) {
        alert(`Film "${movie.title}" sauvegardé avec succès !`);
      } else {
        throw new Error('Failed to save movie');
      }
    } catch (error) {
      console.error('Error saving movie:', error);
      alert('Erreur lors de la sauvegarde du film');
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-2">Gestion des Films</h1>
          <p className="text-muted text-lg">Recherchez et sauvegardez des films depuis TMDB</p>
        </div>

        <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow mb-6">
          <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
            <FaSearch className="text-gold mr-2" />
            Rechercher sur TMDB
          </h2>
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="Rechercher un film..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchMovies()}
              className="flex-grow px-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
            />
            <button
              onClick={searchMovies}
              disabled={searchLoading}
              className="bg-gold text-primary px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center space-x-2 disabled:opacity-50"
            >
              <FaSearch />
              <span>{searchLoading ? 'Recherche...' : 'Rechercher'}</span>
            </button>
          </div>
        </div>

        <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-light">
              Films {movies.length > 0 && `(${movies.length} résultats)`}
            </h2>
            <div className="text-muted text-sm">
              Cliquez sur "Save" pour ajouter un film à votre plateforme
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="text-muted text-lg">Chargement des films...</div>
            </div>
          ) : movies.length === 0 ? (
            <div className="text-center py-12 text-muted">
              <div className="text-lg mb-2">Aucun film trouvé</div>
              <div className="text-sm">
                {searchTerm
                  ? "Essayez avec d'autres termes de recherche"
                  : 'Chargement...'}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <div key={movie.id} className="relative">
                  <MovieCard movie={movie} showSaveButton={true} onSave={saveMovie} />
                  <div className="absolute top-3 left-3 z-10">
                    <button
                      onClick={() => saveMovie(movie)}
                      className="bg-accent text-light px-3 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold cinema-glow flex items-center space-x-2 text-sm"
                      title="Sauvegarder dans la base de données"
                    >
                      <FaSave />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
