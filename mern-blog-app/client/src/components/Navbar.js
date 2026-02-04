'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📝 BlogApp
        </Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          
          {user ? (
            <>
              <Link to="/create-blog" className="nav-link">Create Blog</Link>
              <Link to="/my-blogs" className="nav-link">My Blogs</Link>
              <div className="nav-user">
                <span className="user-name">{user.name}</span>
                <button onClick={onLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link btn-nav">Login</Link>
              <Link to="/signup" className="nav-link btn-nav">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
