'use client';

import React, { useState, useEffect } from 'react';
import { blogAPI } from '../api';
import BlogCard from '../components/BlogCard';
import './Home.css';

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [allTags, setAllTags] = useState([]);

  // Fetch all blogs on mount
  useEffect(() => {
    fetchBlogs();
  }, [selectedTag]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError('');
      let response;

      if (selectedTag) {
        response = await blogAPI.searchByTag(selectedTag);
      } else {
        response = await blogAPI.getAllBlogs();
      }

      setBlogs(response.data.blogs || []);

      // Extract all unique tags from blogs
      const tags = new Set();
      response.data.blogs.forEach((blog) => {
        blog.tags.forEach((tag) => tags.add(tag));
      });
      setAllTags(Array.from(tags));

      console.log('[v0] Blogs loaded:', response.data.blogs.length);
    } catch (err) {
      setError('Failed to load blogs. Please try again.');
      console.log('[v0] Error loading blogs:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchBlogs();
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await blogAPI.searchBlogs(searchQuery);
      setBlogs(response.data.blogs || []);
      console.log('[v0] Search completed:', response.data.blogs.length);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.log('[v0] Search error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTagFilter = (tag) => {
    if (selectedTag === tag) {
      setSelectedTag('');
    } else {
      setSelectedTag(tag);
    }
  };

  const handleClearFilters = () => {
    setSelectedTag('');
    setSearchQuery('');
    fetchBlogs();
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Welcome to BlogApp</h1>
        <p>Discover amazing blogs from our community</p>
      </div>

      <div className="search-section">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search blogs by title or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      <div className="filters-section">
        <div className="filters-header">
          <h3>Filter by Tags</h3>
          {(selectedTag || searchQuery) && (
            <button onClick={handleClearFilters} className="btn-clear-filters">
              Clear Filters
            </button>
          )}
        </div>
        <div className="tags-filter">
          {allTags.slice(0, 10).map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagFilter(tag)}
              className={`filter-tag ${selectedTag === tag ? 'active' : ''}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading blogs...</div>
      ) : blogs.length > 0 ? (
        <div className="blogs-grid">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      ) : (
        <div className="no-blogs">
          <p>No blogs found. Start by creating one! 📝</p>
        </div>
      )}
    </div>
  );
}

export default Home;
