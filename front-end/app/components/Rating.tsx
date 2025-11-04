'use client';

import { useState, useEffect } from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

export default function Rating({ movieId }: { movieId: string }) {
  const [userRating, setUserRating] = useState(0);
  const [averageRating, setAverageRating] = useState('0.0');
  const [totalRatings, setTotalRatings] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUserLogin();
    fetchRatings();
  }, [movieId]);

  const checkUserLogin = async () => {
    try {
      const response = await fetch('/api/cookie');
      const data = await response.json();
      
      if (data.loggedIn) {
        setUserId(data.userId);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchRatings = async () => {
    try {
      const url = userId 
        ? `/api/ratings?movieId=${movieId}&userId=${userId}`
        : `/api/ratings?movieId=${movieId}`;
        
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        setAverageRating(data.data.averageRating);
        setTotalRatings(data.data.totalRatings);
        if (data.data.userRating) {
          setUserRating(data.data.userRating);
        }
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (rating: number) => {
    if (!userId) {
      alert('Please log in to rate');
      return;
    }

    try {
      const response = await fetch('/api/ratings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          movieId: parseInt(movieId),
          rating
        }),
      });

      const data = await response.json();

      if (data.success) {
        setUserRating(rating);
        fetchRatings();
        alert('Rating saved!');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
        <h2 className="text-2xl font-bold text-light mb-4">Rate this Movie</h2>
        <p className="text-muted text-center py-4">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
      <h2 className="text-2xl font-bold text-light mb-4">Rate this Movie</h2>
      
      {userId ? (
        <div className="text-center mb-6">
          <div className="flex justify-center space-x-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRating(star)}
                className="text-3xl"
              >
                {star <= userRating ? (
                  <FaStar className="text-gold" />
                ) : (
                  <FaRegStar className="text-muted" />
                )}
              </button>
            ))}
          </div>

          {userRating > 0 && (
            <p className="text-gold font-semibold">
              Your rating: {userRating} star{userRating > 1 ? 's' : ''}
            </p>
          )}
        </div>
      ) : (
        <div className="text-center mb-6 p-4 bg-primary rounded-lg border border-muted">
          <p className="text-muted mb-3">Log in to rate this movie</p>
          <a 
            href="/auth/login"
            className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90"
          >
            Log In
          </a>
        </div>
      )}

      <div className="p-4 bg-primary rounded-lg border border-muted">
        <h3 className="text-lg font-semibold text-light mb-3">Community Rating</h3>
        <div className="flex items-center justify-between">
          <span className="text-light font-semibold">Average</span>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gold">{averageRating}</span>
            <FaStar className="text-gold" />
          </div>
        </div>
        <p className="text-muted text-sm mt-1">
          Based on {totalRatings} ratings
        </p>
      </div>
    </div>
  );
}