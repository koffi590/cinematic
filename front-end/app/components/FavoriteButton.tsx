'use client';

import { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

interface FavoriteButtonProps {
  movieId: string;
}

export default function FavoriteButton({ movieId }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const checkUserAndFavorites = async () => {
      try {
        const cookieResponse = await fetch('/api/cookie');
        const cookieData = await cookieResponse.json();
        
        if (!cookieData.loggedIn) return;
        
        setUserId(cookieData.userId);
        
        const favResponse = await fetch(`/api/favorites?userId=${cookieData.userId}`);
        const favData = await favResponse.json();
        
        if (favData.success) {
          const movieIdNumber = parseInt(movieId);
          setIsFavorite(favData.data.includes(movieIdNumber));
        }
      } catch (error) {
        console.error('Error:', error);
      }
    };

    checkUserAndFavorites();
  }, [movieId]);

  const toggleFavorite = async () => {
    if (!userId) {
      alert('Please log in to manage favorites');
      window.location.href = '/auth/login';
      return;
    }

    try {
      setLoading(true);

      if (isFavorite) {
        // Remove from favorites
        await fetch(`/api/favorites?userId=${userId}&movieId=${movieId}`, {
          method: 'DELETE',
        });
        setIsFavorite(false);
      } else {
        // Add to favorites
        await fetch('/api/favorites', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            movieId: parseInt(movieId)
          }),
        });
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (!userId) {
    return (
      <button
        onClick={() => window.location.href = '/auth/login'}
        className="bg-secondary text-light px-6 py-3 rounded-lg hover:bg-muted transition-colors font-semibold flex items-center space-x-2"
      >
        <FaRegHeart />
        <span>Log in to add</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleFavorite}
      disabled={loading}
      className={`px-6 py-3 rounded-lg transition-colors font-semibold flex items-center space-x-2 ${
        isFavorite
          ? 'bg-accent text-light hover:bg-opacity-90'
          : 'bg-secondary text-light hover:bg-muted'
      } disabled:opacity-50`}
    >
      {isFavorite ? <FaHeart /> : <FaRegHeart />}
      <span>
        {loading 
          ? 'Loading...' 
          : isFavorite 
            ? 'Remove from favorites' 
            : 'Add to favorites'
        }
      </span>
    </button>
  );
}