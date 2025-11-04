'use client';
import { IoMdMenu } from "react-icons/io";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MdOutlineMovieFilter } from "react-icons/md";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({ role: '', userId: '' });

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await fetch('/api/cookie');
        const data = await res.json();
        setIsLoggedIn(data.loggedIn);
        
        if (data.loggedIn && data.userId) {
          const userRes = await fetch(`/api/users/${data.userId}`);
          const userData = await userRes.json();
          setUserData({
            role: userData.data.role,
            userId: data.userId
          });
        }
      } catch (err) {
        console.error("Login check failed", err);
      }
    };

    checkLogin();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
      });
      if (res.redirected) {
        window.location.href = res.url;
      } else {
        window.location.href = '/';
      }
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="bg-primary text-light border-b-2 border-accent sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-bold gold-text hover:text-accent transition-colors flex items-center space-x-2"
          >
            <span className="text-3xl"><MdOutlineMovieFilter /></span>
            <span>My Rotten Tomatoes</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 items-center">
            {userData.role === 'admin' && (
              <Link 
                href="/admin" 
                className="bg-gold text-primary px-4 py-2 rounded-lg font-semibold flex items-center space-x-2 hover:bg-opacity-90 transition-colors"
              >
                <span> Admin</span>
              </Link>
            )}
            
            <Link href="/movies" className="hover:text-gold transition-colors font-medium py-2">Movies</Link>

            {isLoggedIn ? (
              <>
                <Link
                  href="/movies/favorites"
                  className="hover:text-gold transition-colors font-medium py-2"
                >
                  Favorites
                </Link>
                
                <Link 
                  href={`/profile/?id=${userData.userId}`}
                  className="hover:text-gold transition-colors font-medium py-2"
                >
                  Profile
                </Link>
                
                <button 
                  onClick={handleLogout} 
                  className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="hover:text-gold transition-colors font-medium py-2">Login</Link>
                <Link href="/auth/register" className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">Register</Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-light hover:text-gold transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="text-2xl"><IoMdMenu /></span>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-muted pt-4">
            <div className="flex flex-col space-y-4">
              {/* Bouton Admin mobile visible seulement pour les admins */}
              {userData.role === 'admin' && (
                <Link 
                  href="/admin"
                  className="bg-gold text-primary px-4 py-2 rounded-lg font-semibold text-center hover:bg-opacity-90 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  👑 Admin
                </Link>
              )}
              
              <Link href="/movies" className="hover:text-gold transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Movies</Link>

              {isLoggedIn ? (
                <>
                  <Link
                    href="/movies/favorites"
                    className="hover:text-gold transition-colors font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Favorites
                  </Link>
                  
                  <Link 
                    href={`/profile/?id=${userData.userId}`}
                    className="hover:text-gold transition-colors font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }} 
                    className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="hover:text-gold transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Login</Link>
                  <Link href="/auth/register" className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold text-center" onClick={() => setIsMenuOpen(false)}>Register</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}