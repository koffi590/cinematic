"use client";

import axios from 'axios';
import { useEffect, useState } from 'react';
import { FaUsers, FaFilm, FaComment, FaStar } from 'react-icons/fa';

export default function AdminStats() {

  useEffect(() => {
    const loadStatsUsers = () => {
    axios.get("/api/users/count")
      .then((res) => {
        console.log("Nombre total d’utilisateurs :", res.data.totalUsers);
        setTotalUsers(res.data.totalUsers);
      })
      .catch(console.error);
    };
    const loadStatsMovies = () => {
      axios.get("/api/movies/count")
        .then((res) => {
          console.log("Nombre total de films :", res.data.totalMovies);
          setTotalMovies(res.data.totalMovies);
        })
        .catch(console.error);
    };
    const loadStatsComments = () => {
      axios.get("/api/comments/count")
        .then((res) => {
          console.log("Nombre total de commentaires :", res.data.totalComments);
          setTotalComments(res.data.totalComments);
        })
        .catch(console.error);
    };

    loadStatsUsers();
    loadStatsMovies();
    loadStatsComments();
  }, []);

  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [totalMovies, setTotalMovies] = useState<number | null>(null);
  const [totalComments, setTotalComments] = useState<number | null>(null);
  // const [averageRating, setAverageRating] = useState<number | null>(null);

  const stats = [
    { label: "Total Users", value: totalUsers !== null ? `${totalUsers}` : "—", icon: FaUsers },
    { label: "Movies in Database", value: totalMovies !== null ? `${totalMovies}` : "—", icon: FaFilm },
    { label: "Comments", value: totalComments !== null ? `${totalComments}` : "—", icon: FaComment },
    // { label: "Average Rating", value: averageRating !== null ? `${averageRating}/5` : "—", icon: FaStar }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-light mt-1">{stat.value}</p>
            </div>
            <stat.icon className="text-3xl text-gold" />
          </div>
        </div>
      ))}
    </div>
  );
}