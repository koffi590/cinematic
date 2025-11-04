const TMDB_API_KEY = "bf35cd1af556514782b316d5a266ad15";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export async function getAllPopularMovies(pages: number = 3) {
  const allMovies: any[] = [];

  try {
    const promises = Array.from({ length: pages }, (_, i) => 
      fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=fr-FR&page=${i + 1}`, {
        next: { revalidate: 3600 }
      }).then(res => {
        if (!res.ok) throw new Error(`Erreur sur la page ${i + 1}`);
        return res.json();
      })
    );

    const results = await Promise.all(promises);
    
    results.forEach(data => {
      if (data.results) {
        allMovies.push(...data.results);
      }
    });

    return allMovies;
  } catch (error) {
    console.error('Error in getAllPopularMovies:', error);
    throw error;
  }
}

export async function searchMovies(query: string) {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=fr-FR`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) throw new Error('Erreur lors de la recherche');
    
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
}



export async function getMovieDetails(movieId: number) {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=fr-FR&append_to_response=credits`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) throw new Error('Erreur lors du chargement des détails');
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
}