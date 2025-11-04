"use client";

import Header from "@/app/components/Header";
import SearchFilters from "@/app/components/SearchFilters";
import axios from "axios";
// import { button } from "framer-motion/m";
import { link } from "fs";
import Link from "next/dist/client/link";
import { useEffect, useState } from "react";


interface Movie {
  _id: string;
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
}

const TMDB_API_KEY = "bf35cd1af556514782b316d5a266ad15";

export default function getSavedMovies() {

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/api/movies")
      .then((res) => setMovies(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // const handleDetail = (movie: Movie) => { 
  //  <Link href={`/movies/${movie.id}`} className="flex-grow flex flex-col">

  //   </Link>
  // };

  console.log(movies);

  if (loading) return <p className="p-6">Chargement...</p>;
  if (!movies.length) return <p className="p-6">Aucun film enregistré</p>;

  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-4">All Movies</h1>
          <p className="text-muted text-lg">
            Discover our movie collection and share your reviews
          </p>
        </div>

        <SearchFilters />

        {movies.length === 0 ? (
          <div className="bg-secondary rounded-lg cinema-border p-12 text-center cinema-glow">
            <h2 className="text-2xl font-bold text-light mb-4">No Movies Available</h2>
            <p className="text-muted mb-6">
              The administrator hasn't added any movies to the platform yet.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
              {movies.map((movie) => (
                // <MovieCard key={movie._id} movie={movie} />

                <div key={movie._id} className="bg-secondary rounded-lg cinema-border overflow-hidden hover-glow transition-all duration-300 group relative h-full flex flex-col">
                  <Link href={`/movies/${movie.id}`} className="flex-grow flex flex-col">
                    <img
                      src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : `https://via.placeholder.com/300x450/1e1e1e/ffffff?text=${encodeURIComponent(movie.title)}`}
                      alt={movie.title}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="text-lg font-semibold text-light mb-2 line-clamp-2 group-hover:text-gold transition-colors">{movie.title}</h3>
                      <p className="text-muted line-clamp-3">{movie.overview}</p>
                    </div>

                    <button className="bg-accent text-light px-4 py-2 rounded-lg cinema-border hover-glow transition-colors m-4 mt-auto">
                      Add to Favorites
                    </button>

                    {/* <Link href={`/movies/${movie.id}`} className="flex-grow flex flex-col">
                    <button className="bg-accent text-light px-4 py-2 rounded-lg cinema-border hover-glow transition-colors m-4 mt-auto">
                      Detail
                    </button></Link> */}
                  </Link>
                </div>
              ))}
            </div>

            {/* <div className="flex justify-center mt-12">
              <div className="flex space-x-2">
                <button className="bg-secondary text-light px-4 py-2 rounded-lg cinema-border hover-glow transition-colors">
                  Previous
                </button>
                <button className="bg-accent text-light px-4 py-2 rounded-lg cinema-border hover-glow transition-colors">
                  1
                </button>
                <button className="bg-secondary text-light px-4 py-2 rounded-lg cinema-border hover-glow transition-colors">
                  2
                </button>
                <button className="bg-secondary text-light px-4 py-2 rounded-lg cinema-border hover-glow transition-colors">
                  Next
                </button>
              </div>
            </div> */}
          </>
        )}
      </main>
    </div>
  );
}