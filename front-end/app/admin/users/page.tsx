'use client';

import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import axios from "axios";
import Cookies from 'js-cookie';
import {
  FaSearch,
  FaUserShield,
  FaBan,
  FaTrash,
  FaUser,
  FaUserCheck,
  FaTimes
} from 'react-icons/fa';

interface User {
  username: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string,
}

export default function UsersManagement() {

  const [users, setUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [, setIsLoggedIn] = useState(false);
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const currentUserId = Cookies.get('token')?.split('.')[1]
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await axios.get("/api/users");
        setUsers(res.data.data);
      } catch (error) {
        console.error("Erreur lors du chargement des utilisateurs :", error);
      }
    };
    loadUsers();
  }, []);

  console.log(users);

  const toggleUserRole = async (userId: string, currentRole: string) => {
    // Optimistic UI update (immediate local update)
    const updatedRole = currentRole === 'user' ? 'admin' : 'user';

    try {
      // Send the request to update the role in the backend
      const response = await axios.patch(`/api/users/${userId}`, {
        role: updatedRole
      });

      if (response.status === 200) {
        // Successfully updated role, now update the local state
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === userId ? { ...user, role: updatedRole } : user
          )
        );
        alert('Role updated successfully');
      }
    } catch (error) {
      console.error("Error updating role:", error);

      // Revert the local role change if the backend update failed
      setUsers((prevUsers) =>
        prevUsers.map(user =>
          user._id === userId
            ? { ...user, role: currentRole }  // Revert back to the old role
            : user
        )
      );

      alert("Failed to update role.");
    }
  };

  const userdetail = async (userId: string) => {
    try {
      const response = await axios.get(`/api/users/${userId}`);
      // console.log(response.data)
      if (response.status === 200) {
        setSelectedUser(response.data.data);
        setModalOpen(true);
      }
    } catch (error) {
      console.log('An error occurred fetching user details!', error);
      alert("Failed to load user details.");
    }
  }
  const deleteUser = async (id: string) => {

    if (id === currentUserId) {
      alert('You cannot delete your own account.');
      return;
    }
    console.log(`Comparing ${id} with ${currentUserId}`) 
    if (!confirm("Delete this user ?")) return;
    try {
      await axios.delete(`/api/users/${id}`);
      setUsers((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      console.error("Error while deleting:", err);
      alert("Error while deleting!");
    }
  }

  const checkLogin = async () => {
      try {
        const res = await fetch('/api/cookie');
        const data = await res.json();
        setIsLoggedIn(data.loggedIn);
      } catch (err) {
        console.error("Login check failed", err);
      }
    };
  
  const filteredUsers = Array.isArray(users)
    ? users.filter(user =>
      user?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : [];


  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-light mb-2">User Management</h1>
          <p className="text-muted text-lg">Manage user accounts and permissions</p>
        </div>

        <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-muted" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div className="bg-secondary rounded-lg cinema-border overflow-hidden cinema-glow">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary border-b border-muted">
                  <th className="px-6 py-4 text-left text-light font-semibold">User</th>
                  <th className="px-6 py-4 text-left text-light font-semibold">Email</th>
                  <th className="px-6 py-4 text-left text-light font-semibold">Role</th>
                  <th className="px-6 py-4 text-left text-light font-semibold">Join Date</th>
                  <th className="px-6 py-4 text-left text-light font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-muted hover:bg-primary transition-colors"
                  >
                    <td className="px-6 py-4 text-light">{user.username}</td>
                    <td className="px-6 py-4 text-muted">{user.email}</td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'admin'
                          ? 'bg-gold text-primary'
                          : 'bg-muted text-light'
                          }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-muted">{new Date(user.createdAt).toLocaleDateString()}</td>

                    <td className="px-6 py-4">
                      <div className="flex space-x-2 items-center">
                        {user._id !== currentUserId && ( <button
                          onClick={() => toggleUserRole(user._id, user.role)}
                          className="bg-blue-600 text-light px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors flex items-center space-x-1"
                        >
                          <FaUserShield className="text-xs" />
                          <span>{user.role === 'user' ? 'Admin' : 'User'}</span>
                        </button>)}
                       
                        {user._id !== currentUserId && (
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600 transition-colors flex items-center space-x-1"
                          >
                            <FaTrash className="text-xs" />
                            <span>Delete</span>
                          </button>
                        )}


                        <button
                          onClick={() => userdetail(user._id)}
                          className="bg-green-500 text-white px-2 py-1 rounded text-sm hover:bg-green-600 transition-colors flex items-center space-x-1"
                        >
                          <FaUserCheck className="text-xs" />
                          <span>Details</span>
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-8 text-muted">
            <FaUser className="text-4xl mx-auto mb-4 opacity-50" />
            <p>No users found</p>
          </div>
        )}
      </main>

      {/* Modal */}
      {modalOpen && selectedUser && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setModalOpen(false)} // Close modal on outside click
        >
          <div
            className="bg-secondary rounded-lg p-6 w-96 max-w-full relative"
            onClick={e => e.stopPropagation()} // Prevent close on modal click
          >
            <button
              className="absolute top-2 right-2 text-white hover:text-red-500"
              onClick={() => setModalOpen(false)}
            >
              <FaTimes size={20} />
            </button>

            <h2 className="text-2xl font-bold mb-4 text-light">User Details</h2>

            {selectedUser && (
              <div className="text-light space-y-2">
                <p className="text-light space-y-2"><strong>Username:</strong> {selectedUser.username}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Role:</strong> {selectedUser.role}</p>
                <p><strong>Joined:</strong> {new Date(selectedUser.createdAt).toLocaleDateString()}</p>
              </div>
            )}

            <button
              className="mt-6 bg-blue-600 px-4 py-2 rounded text-light hover:bg-blue-700 transition-colors"
              onClick={() => setModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
