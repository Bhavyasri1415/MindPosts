'use client';

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../api';
import './UserBlogs.css';

function UserBlogs({ user }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserBlogs();
  }, [user]);

  const fetchUserBlogs = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await blogAPI.getBlogsByAuthor(user.id);
      setBlogs(response.data.blogs || []);
      console.log('[v0] User blogs loaded:', response.data.blogs.length);
    } catch (err) {
      setError('Failed to load your blogs');
      console.log('[v0] Error loading user blogs:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return;
    }

    try {
      await blogAPI.deleteBlog(blogId);
      setBlogs(blogs.filter((b) => b._id !== blogId));
      console.log('[v0] Blog deleted:', blogId);
    } catch (err) {
      alert('Failed to delete blog');
      console.log('[v0] Error deleting blog:', err.message);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="user-blogs-page">
      <div className="user-blogs-container">
        <div className="user-blogs-header">
          <h1>My Blogs</h1>
          <p>Total: {blogs.length} blog{blogs.length !== 1 ? 's' : ''}</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading your blogs...</div>
        ) : blogs.length > 0 ? (
          <div className="blogs-list">
            {blogs.map((blog) => (
              <div key={blog._id} className="blog-list-item">
                <img src={blog.image} alt={blog.title} className="item-image" />

                <div className="item-content">
                  <h3 className="item-title">
                    <Link to={`/blog/${blog._id}`}>{blog.title}</Link>
                  </h3>

                  <p className="item-excerpt">
                    {blog.content.substring(0, 150)}...
                  </p>

                  <div className="item-meta">
                    <span className="meta-date">{formatDate(blog.createdAt)}</span>
                    <span className="meta-separator">•</span>
                    <span className="meta-stats">
                      ❤️ {blog.likesCount || 0} • 💬 {blog.commentsCount || 0}
                    </span>
                  </div>

                  <div className="item-tags">
                    {blog.tags.map((tag, index) => (
                      <span key={index} className="tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="item-actions">
                  <Link to={`/blog/${blog._id}`} className="btn btn-primary btn-sm">
                    View
                  </Link>
                  <button
                    onClick={() => handleDeleteBlog(blog._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-blogs">
            <p>You haven't created any blogs yet.</p>
            <Link to="/create-blog" className="btn btn-primary">
              Create Your First Blog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserBlogs;
