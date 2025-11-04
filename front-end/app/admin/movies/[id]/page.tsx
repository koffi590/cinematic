import { FaStar, FaClock, FaGlobe } from 'react-icons/fa';

interface MovieDetails {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  release_date: string;
  runtime: number;
  vote_average: number;
  genres: { id: number; name: string }[];
  original_language: string;
  popularity: number;
}

const TMDB_API_KEY = "bf35cd1af556514782b316d5a266ad15";

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}&language=fr-FR`
  );
  
  if (!res.ok) {
    return <div className="text-center text-red-400 mt-10">Erreur de chargement du film.</div>;
  }

  const movie: MovieDetails = await res.json();

  return (
    <div className="min-h-screen bg-secondary text-light p-6 md:p-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="rounded-2xl shadow-lg"
        />

        <div className="flex flex-col justify-center space-y-4">
          <h1 className="text-3xl font-bold text-gold">{movie.title}</h1>
          <p className="text-muted text-sm">
            Sortie le : {new Date(movie.release_date).toLocaleDateString('fr-FR')}
          </p>
          <p className="text-base">{movie.overview}</p>

          <div className="flex flex-wrap gap-2 mt-3">
            {movie.genres.map((g) => (
              <span key={g.id} className="bg-gold/20 px-3 py-1 rounded-full text-sm text-gold">
                {g.name}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5 mt-4 text-sm">
            <span className="flex items-center gap-1"><FaStar className="text-gold" /> {movie.vote_average.toFixed(1)}</span>
            <span className="flex items-center gap-1"><FaClock /> {movie.runtime} min</span>
            <span className="flex items-center gap-1"><FaGlobe /> {movie.original_language.toUpperCase()}</span>
          </div>

          <p className="text-muted text-sm">Popularité : {movie.popularity.toFixed(0)}</p>
        </div>
      </div>
    </div>
  );
}