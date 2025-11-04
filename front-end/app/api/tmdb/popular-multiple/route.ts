import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pages = parseInt(searchParams.get('pages') || '3');
  const apiKey = "bf35cd1af556514782b316d5a266ad15";
  
  const allMovies: any[] = [];

  try {
    const promises = [];
    for (let i = 1; i <= pages; i++) {
      promises.push(
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=fr-FR&page=${i}`)
          .then(res => {
            if (!res.ok) throw new Error(`Failed to fetch page ${i}`);
            return res.json();
          })
          .then(data => data.results)
      );
    }

    const results = await Promise.all(promises);
    results.forEach(movies => allMovies.push(...movies));

    return NextResponse.json(allMovies);
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return NextResponse.json({ error: 'Failed to fetch movies from TMDB' }, { status: 500 });
  }
}