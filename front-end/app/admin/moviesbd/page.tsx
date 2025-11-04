"use client";

import { useState, useEffect } from "react";
import Header from "@/app/components/Header";
import { FaSearch, FaStar, FaTrash } from "react-icons/fa";
import axios from "axios";

interface Movie {
  _id: string;
  id: string;
  title: string;
  poster_path: string;
  release_date: string;
  overview: string;
}

export default function MoviesManagement() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const res = await axios.get("/api/movies");
        setMovies(res.data);
      } catch (error) {
        console.error("Erreur lors du chargement des films :", error);
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  const searchMovies = async () => {
    if (!searchTerm.trim()) return;
    setSearchLoading(true);

    try {
      const response = await axios.get(
        `/api/movies/search?query=${encodeURIComponent(searchTerm)}`
      );
      setMovies(response.data.results || []);
    } catch (error) {
      console.error("Erreur lors de la recherche :", error);
    } finally {
      setSearchLoading(false);
    }
  };

  const deleteMovie = async (id: string) => {
    if (!confirm("Supprimer ce film ?")) return;
    try {
      await axios.delete(`/api/movies/${id}`);
      setMovies((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      console.error("Erreur suppression :", err);
      alert("Échec de la suppression");
    }
  };

  return (
    <div className="min-h-screen bg-dark text-light">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6">Movies Management</h1>

        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary text-light placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
              onKeyDown={(e) => {
                if (e.key === "Enter") searchMovies();
              }}
            />
            <div
              className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer"
              onClick={searchMovies}
            >
              <FaSearch className="text-muted" />
            </div>
          </div>
        </div>

        {loading || searchLoading ? (
          <p className="text-lg animate-pulse">Loading movies...</p>
        ) : movies.length === 0 ? (
          <p className="text-lg">No movies found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="relative bg-secondary rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
              >
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-80 object-cover"
                  />
                ) : (
                  <div className="w-full h-80 flex items-center justify-center bg-gray-800 text-gray-400">
                    No image
                  </div>
                )}


                <div className="p-4">
                  <h2 className="text-lg font-bold mb-2">{movie.title}</h2>
                  <p className="text-sm text-muted mb-2">
                    {movie.release_date
                      ? movie.release_date.slice(0, 4)
                      : "Unknown"}
                  </p>
                  <p className="text-sm text-light line-clamp-3">
                    {movie.overview || "No description available."}
                  </p>

                  <button
                    onClick={() => deleteMovie(movie._id)}
                    className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}