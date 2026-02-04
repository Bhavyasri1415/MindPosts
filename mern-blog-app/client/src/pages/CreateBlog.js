'use client';

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '../api';
import './CreateBlog.css';

function CreateBlog() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: '',
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) {
      setError('Tag cannot be empty');
      return;
    }

    if (formData.tags.includes(tagInput.trim())) {
      setError('This tag already exists');
      return;
    }

    if (formData.tags.length >= 5) {
      setError('Maximum 5 tags allowed');
      return;
    }

    setFormData((prev) => ({
      ...prev,
      tags: [...prev.tags, tagInput.trim()],
    }));
    setTagInput('');
    setError('');
  };

  const handleRemoveTag = (index) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (!formData.content.trim()) {
      setError('Content is required');
      return;
    }

    if (formData.tags.length === 0) {
      setError('At least one tag is required');
      return;
    }

    if (formData.title.length < 5) {
      setError('Title must be at least 5 characters');
      return;
    }

    if (formData.content.length < 20) {
      setError('Content must be at least 20 characters');
      return;
    }

    try {
      setLoading(true);
      const response = await blogAPI.createBlog({
        title: formData.title,
        content: formData.content,
        image: formData.image,
        tags: formData.tags,
      });

      console.log('[v0] Blog created:', response.data.blog._id);

      setSuccess('Blog created successfully!');
      setTimeout(() => {
        navigate(`/blog/${response.data.blog._id}`);
      }, 1000);
    } catch (err) {
      console.log('[v0] Blog creation error:', err.response?.data?.message);
      setError(err.response?.data?.message || 'Failed to create blog');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-blog-page">
      <div className="create-blog-container">
        <h1 className="page-title">Create New Blog</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="create-blog-form">
          <div className="form-group">
            <label htmlFor="title">Blog Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter an attractive blog title"
              className="form-input"
            />
            <small className="form-hint">
              {formData.title.length}/100 characters
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="content">Blog Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your amazing blog content here..."
              rows="12"
              className="form-textarea"
            ></textarea>
            <small className="form-hint">
              {formData.content.length} characters
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="image">Blog Image URL</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="form-input"
            />
            <small className="form-hint">
              Optional: Add an image URL for your blog
            </small>
            {formData.image && (
              <img
                src={formData.image}
                alt="Preview"
                className="image-preview"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
          </div>

          <div className="form-group">
            <label htmlFor="tagInput">Add Tags *</label>
            <div className="tag-input-group">
              <input
                type="text"
                id="tagInput"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter a tag and press Enter (max 5)"
                className="form-input"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="btn btn-secondary"
              >
                Add Tag
              </button>
            </div>

            {formData.tags.length > 0 && (
              <div className="tags-container">
                {formData.tags.map((tag, index) => (
                  <div key={index} className="tag">
                    <span>#{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(index)}
                      className="tag-remove"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            <small className="form-hint">
              {formData.tags.length}/5 tags added
            </small>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? 'Creating Blog...' : 'Create Blog'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn btn-secondary btn-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;
