import Header from '../../components/Header';
import { FaUsers, FaComment, FaStar, FaChartLine, FaFire, FaFilm } from 'react-icons/fa';

export default function Statistics() {
  const stats = {
    topRatedMovies: [
      { title: "Viking", rating: 9.2, reviews: 1500 },
      { title: "Game Of Throne", rating: 9.0, reviews: 2000 },
      { title: "Breaking Bad", rating: 8.9, reviews: 1800 }
    ],
    mostCommentedMovies: [
      { title: "L'Attaque des Titans", comments: 450 },
      { title: "HunterXHunter", comments: 380 },
      { title: "Fullmetal Alchemist", comments: 320 }
    ],
    userActivity: {
      newUsers: 45,
      activeUsers: 1234,
      totalReviews: 8901
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-2">Platform Statistics</h1>
          <p className="text-muted text-lg">Detailed analytics of your movie platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow text-center">
            <FaUsers className="text-3xl text-gold mb-2 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">New Users</h3>
            <p className="text-2xl font-bold text-light">{stats.userActivity.newUsers}</p>
            <p className="text-muted text-sm">this month</p>
          </div>
          
          <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow text-center">
            <FaUsers className="text-3xl text-gold mb-2 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">Active Users</h3>
            <p className="text-2xl font-bold text-light">{stats.userActivity.activeUsers}</p>
            <p className="text-muted text-sm">total</p>
          </div>
          
          <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow text-center">
            <FaComment className="text-3xl text-gold mb-2 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">Reviews & Comments</h3>
            <p className="text-2xl font-bold text-light">{stats.userActivity.totalReviews}</p>
            <p className="text-muted text-sm">total</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
            <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
              <FaStar className="text-gold mr-2" />
              Top Rated Movies
            </h2>
            <div className="space-y-3">
              {stats.topRatedMovies.map((movie, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-primary rounded border border-muted">
                  <div>
                    <h4 className="text-light font-semibold">{movie.title}</h4>
                    <p className="text-muted text-sm">{movie.reviews} reviews</p>
                  </div>
                  <span className="bg-gold text-primary px-3 py-1 rounded-full font-semibold">
                    {movie.rating}/10
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
            <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
              <FaComment className="text-gold mr-2" />
              Most Discussed Movies
            </h2>
            <div className="space-y-3">
              {stats.mostCommentedMovies.map((movie, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-primary rounded border border-muted">
                  <div>
                    <h4 className="text-light font-semibold">{movie.title}</h4>
                    <p className="text-muted text-sm">{movie.comments} comments</p>
                  </div>
                  <span className="bg-accent text-light px-3 py-1 rounded-full font-semibold">
                    Popular
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        

        <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow mt-8">
          <h2 className="text-2xl font-bold text-light mb-4 flex items-center">
            <FaChartLine className="text-gold mr-2" />
            User Activity Overview
          </h2>
          <div className="bg-primary rounded-lg p-8 text-center border border-muted">
            <FaChartLine className="text-4xl text-muted mx-auto mb-4" />
            <p className="text-muted">Charts and graphs will come soon</p>
            <p className="text-muted text-sm mt-2">(Coming soon)</p>
          </div>
        </div>
      </main>
    </div>
  );
}