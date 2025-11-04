"use client";

import { useEffect, useState } from 'react';
import AdminStats from '../components/AdminStats';
import Header from '../components/Header';
import { FaUsers, FaFilm, FaChartBar, FaDatabase, FaUserPlus } from 'react-icons/fa';

export default function AdminDashboard() {
  const [latestUser, setLatestUser] = useState<{username: string, createdAt: string} | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatestUser = async () => {
      try {
        const res = await fetch('/api/users/latest');
        const data = await res.json();
        if (data.success && data.latestUser) {
          setLatestUser(data.latestUser);
        }
      } catch (error) {
        console.error("Erreur lors du chargement du dernier utilisateur:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestUser();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-2">Admin Dashboard</h1>
          <p className="text-muted text-lg">Manage your movie platform</p>
        </div>

        <AdminStats />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div className="bg-secondary rounded-lg cinema-border p-6 text-center hover-glow transition-all">
            <FaUsers className="text-3xl text-gold mb-3 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">Users</h3>
            <p className="text-muted text-sm mb-4">Manage user accounts</p>
            <a href="/admin/users" className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors text-sm">
              Manage
            </a>
          </div>

          <div className="bg-secondary rounded-lg cinema-border p-6 text-center hover-glow transition-all">
            <FaFilm className="text-3xl text-gold mb-3 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">Movies</h3>
            <p className="text-muted text-sm mb-4">Delete movies</p>
            <a href="/admin/moviesbd" className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors text-sm">
              Manage
            </a>
          </div>

          {/* <div className="bg-secondary rounded-lg cinema-border p-6 text-center hover-glow transition-all">
            <FaChartBar className="text-3xl text-gold mb-3 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">Statistics</h3>
            <p className="text-muted text-sm mb-4">View detailed analytics</p>
            <a href="/admin/statistics" className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors text-sm">
              View
            </a>
          </div> */}

          <div className="bg-secondary rounded-lg cinema-border p-6 text-center hover-glow transition-all">
            <FaDatabase className="text-3xl text-gold mb-3 mx-auto" />
            <h3 className="text-lg font-semibold text-light mb-2">TMDB API</h3>
            <p className="text-muted text-sm mb-4">Import new movies</p>
            <a href="/admin/movies" className="bg-gold text-primary px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors text-sm">
              Import
            </a>
          </div>
        </div>

        <div className="bg-secondary rounded-lg cinema-border p-6 mt-8 cinema-glow">
          <h2 className="text-2xl font-bold text-light mb-4">Recent Activities</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-primary rounded border border-muted">
              <div className="flex items-center space-x-3">
                <FaUserPlus className="text-green-500" />
                <span className="text-light">
                  New user registered:{" "}
                  <span className="text-gold">
                    {loading ? "Loading..." : (latestUser ? latestUser.username : "No users yet")}
                  </span>
                </span>
              </div>
              <span className="text-muted text-sm">
                {loading ? "" : (latestUser ? formatDate(latestUser.createdAt) : "")}
              </span>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}