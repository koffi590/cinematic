"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import { FaCalendar, FaEdit, FaHeart, FaSave, FaStar, FaTimes, FaUser } from "react-icons/fa";

export default function ProfilePage() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    role: "",
    createdAt: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [stats, setStats] = useState({
    moviesRated: 0,
    reviewsWritten: 0,
    favorites: 0
  });

  // Récupérer l'ID utilisateur et ses données
  useEffect(() => {
    async function fetchUserData() {
      try {
        // Récupérer l'ID depuis le cookie
        const cookieRes = await fetch('/api/cookie');
        const cookieData = await cookieRes.json();
        
        if (cookieData.loggedIn && cookieData.userId) {
          // Récupérer les données utilisateur
          const userRes = await fetch(`/api/users/${cookieData.userId}`);
          const userData = await userRes.json();
          
          setUser(userData.data);
          setEditForm({
            username: userData.data.username,
            email: userData.data.email,
            password: "",
            confirmPassword: ""
          });

          // Récupérer les statistiques
          await fetchUserStats(cookieData.userId);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }

    fetchUserData();
  }, []);

  // Fonction pour récupérer les statistiques
  const fetchUserStats = async (userId: string) => {
    try {
      // Récupérer le nombre de ratings
      const ratingsRes = await fetch(`/api/ratings?userId=${userId}`);
      const ratingsData = await ratingsRes.json();
      
      // Récupérer le nombre de commentaires
      const commentsRes = await fetch(`/api/comments?userId=${userId}`);
      const commentsData = await commentsRes.json();
      
      // Récupérer le nombre de favoris
      const userRes = await fetch(`/api/users/${userId}`);
      const userData = await userRes.json();
      
      setStats({
        moviesRated: ratingsData.data?.length || 0,
        reviewsWritten: commentsData.data?.length || 0,
        favorites: userData.data?.favoris?.length || 0
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setEditForm({
      username: user.username,
      email: user.email,
      password: "",
      confirmPassword: ""
    });
    setIsEditing(false);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editForm.password !== editForm.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    try {
      const cookieRes = await fetch('/api/cookie');
      const cookieData = await cookieRes.json();
      
      const updateData = {
        username: editForm.username,
        email: editForm.email,
        password: editForm.password
      };

      const res = await fetch(`/api/users/${cookieData.userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      if (res.ok) {
        const userRes = await fetch(`/api/users/${cookieData.userId}`);
        const userData = await userRes.json();
        setUser(userData.data);
        
        setIsEditing(false);
        alert('Profile updated successfully!');
      }
    } catch (error) {
      console.error("Error:", error);
      alert('Error updating profile');
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-2">My Profile</h1>
          <p className="text-muted text-lg">Manage your account information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar avec statistiques */}
          <div className="lg:col-span-1">
            <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow sticky top-24">
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold to-accent flex items-center justify-center">
                  <FaUser className="text-3xl text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-light">{user.username}</h2>
                <p className="text-muted">{user.role}</p>
                {user.role === 'admin' && (
                  <span className="inline-block bg-gold text-primary px-3 py-1 rounded-full text-sm font-semibold mt-2">
                     Administrator
                  </span>
                )}
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-primary rounded border border-muted">
                  <div className="flex items-center space-x-3">
                    <FaStar className="text-gold" />
                    <span className="text-light">Movies Rated</span>
                  </div>
                  <span className="text-gold font-semibold">{stats.moviesRated}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-primary rounded border border-muted">
                  <div className="flex items-center space-x-3">
                    <FaEdit className="text-blue-400" />
                    <span className="text-light">Reviews Written</span>
                  </div>
                  <span className="text-blue-400 font-semibold">{stats.reviewsWritten}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-primary rounded border border-muted">
                  <div className="flex items-center space-x-3">
                    <FaHeart className="text-accent" />
                    <span className="text-light">Favorites</span>
                  </div>
                  <span className="text-accent font-semibold">{stats.favorites}</span>
                </div>
              </div>

              <div className="text-center p-3 bg-primary rounded border border-muted">
                <div className="flex items-center justify-center space-x-2 text-muted">
                  <FaCalendar />
                  <span>Member since {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-light">Profile Information</h2>
                {!isEditing ? (
                  <button
                    onClick={handleEdit}
                    className="bg-gold text-primary px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center space-x-2"
                  >
                    <FaEdit />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleUpdate}
                      className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center space-x-2"
                    >
                      <FaSave />
                      <span>Save</span>
                    </button>

                    <button
                      onClick={handleCancel}
                      className="bg-muted text-light px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center space-x-2"
                    >
                      <FaTimes />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div>
                    <label className="block text-light mb-2 font-medium">Name</label>
                    <input
                      type="text"
                      value={editForm.username}
                      onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                      className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-light mb-2 font-medium">Email</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-light mb-2 font-medium">New Password</label>
                    <input
                      type="password"
                      value={editForm.password}
                      onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                      placeholder="Leave empty to keep current password"
                      className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-light mb-2 font-medium">Confirm New Password</label>
                    <input
                      type="password"
                      value={editForm.confirmPassword}
                      onChange={(e) => setEditForm({ ...editForm, confirmPassword: e.target.value })}
                      placeholder="Confirm new password"
                      className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-light mb-2 font-medium">Name</label>
                    <p className="text-light bg-primary p-3 rounded border border-muted">{user.username}</p>
                  </div>
                  <div>
                    <label className="block text-light mb-2 font-medium">Email</label>
                    <p className="text-light bg-primary p-3 rounded border border-muted">{user.email}</p>
                  </div>
                  <div>
                    <label className="block text-light mb-2 font-medium">Password</label>
                    <p className="text-muted bg-primary p-3 rounded border border-muted">••••••••</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}