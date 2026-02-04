'use client';

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { authAPI } from './api';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CreateBlog from './pages/CreateBlog';
import BlogDetail from './pages/BlogDetail';
import UserBlogs from './pages/UserBlogs';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await authAPI.getCurrentUser();
          setUser(response.data.user);
          console.log('[v0] User logged in:', response.data.user.email);
        }
      } catch (error) {
        console.log('[v0] Not logged in or session expired');
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    console.log('[v0] User logged out');
  };

  const handleLoginSuccess = (userData, token) => {
    setUser(userData);
    localStorage.setItem('token', token);
    console.log('[v0] User logged in successfully');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup onSignupSuccess={handleLoginSuccess} />} />
          <Route path="/create-blog" element={user ? <CreateBlog /> : <Navigate to="/login" />} />
          <Route path="/blog/:id" element={<BlogDetail user={user} />} />
          <Route path="/my-blogs" element={user ? <UserBlogs user={user} /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
