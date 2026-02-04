'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogAPI, commentAPI, likeAPI } from '../api';
import './BlogDetail.css';

function BlogDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchBlogDetail();
  }, [id]);

  const fetchBlogDetail = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getBlogById(id);
      setBlog(response.data.blog);
      setComments(response.data.comments || []);
      setLikesCount(response.data.blog.likesCount || 0);

      if (user) {
        try {
          const likeStatus = await likeAPI.checkLikeStatus(id);
          setIsLiked(likeStatus.data.isLiked);
        } catch (err) {
          console.log('[v0] Error checking like status:', err.message);
        }
      }

      console.log('[v0] Blog loaded:', response.data.blog.title);
    } catch (err) {
      setError('Failed to load blog');
      console.log('[v0] Error loading blog:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      alert('Please login to like blogs');
      navigate('/login');
      return;
    }

    try {
      const response = await likeAPI.likeBlog(id);
      setIsLiked(response.data.isLiked);
      setLikesCount(response.data.likesCount);
      console.log('[v0] Like toggled:', response.data.isLiked);
    } catch (err) {
      console.log('[v0] Error toggling like:', err.message);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!user) {
      alert('Please login to comment');
      navigate('/login');
      return;
    }

    if (!commentText.trim()) {
      alert('Comment cannot be empty');
      return;
    }

    try {
      setSubmittingComment(true);
      const response = await commentAPI.addComment({
        blogId: id,
        content: commentText,
      });

      setComments([response.data.comment, ...comments]);
      setCommentText('');
      console.log('[v0] Comment added');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add comment');
      console.log('[v0] Error adding comment:', err.message);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await commentAPI.deleteComment(commentId);
      setComments(comments.filter((c) => c._id !== commentId));
      console.log('[v0] Comment deleted');
    } catch (err) {
      alert('Failed to delete comment');
      console.log('[v0] Error deleting comment:', err.message);
    }
  };

  const handleDeleteBlog = async () => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return;
    }

    try {
      await blogAPI.deleteBlog(id);
      console.log('[v0] Blog deleted');
      navigate('/');
    } catch (err) {
      alert('Failed to delete blog');
      console.log('[v0] Error deleting blog:', err.message);
    }
  };

  const handleEditBlog = () => {
    navigate(`/edit-blog/${id}`);
  };

  const handleShareBlog = () => {
    const shareUrl = window.location.href;
    const text = `Check out this blog: ${blog.title}`;

    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: text,
        url: shareUrl,
      });
    } else {
      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
      window.open(tweetUrl, '_blank');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) return <div className="loading">Loading blog...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!blog) return <div className="error-message">Blog not found</div>;

  return (
    <div className="blog-detail-page">
      <div className="blog-detail-container">
        {/* Blog Header */}
        <div className="blog-header">
          <img src={blog.image} alt={blog.title} className="blog-header-image" />
          <div className="blog-header-overlay">
            <h1 className="blog-header-title">{blog.title}</h1>
          </div>
        </div>

        {/* Blog Meta */}
        <div className="blog-meta-section">
          <div className="blog-author-info">
            <img
              src={blog.author.profileImage}
              alt={blog.author.name}
              className="author-avatar"
            />
            <div className="author-details">
              <h3 className="author-name">{blog.author.name}</h3>
              <p className="blog-date">{formatDate(blog.createdAt)}</p>
            </div>
          </div>

          {user && user.id === blog.author._id && (
            <div className="blog-actions">
              <button onClick={handleEditBlog} className="btn btn-secondary btn-small">
                Edit
              </button>
              <button onClick={handleDeleteBlog} className="btn btn-danger btn-small">
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Blog Content */}
        <div className="blog-content-wrapper">
          <div className="blog-main-content">
            <div className="blog-body">{blog.content}</div>

            {/* Tags */}
            <div className="blog-tags">
              {blog.tags.map((tag, index) => (
                <span key={index} className="tag-badge">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Engagement Stats */}
            <div className="engagement-section">
              <div className="engagement-stat">
                <span className="stat-icon">👁️</span>
                <span className="stat-text">{blog.views || 0} views</span>
              </div>
              <div className="engagement-stat">
                <span className="stat-icon">💬</span>
                <span className="stat-text">{comments.length} comments</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                onClick={handleLike}
                className={`btn-action ${isLiked ? 'active' : ''}`}
              >
                {isLiked ? '❤️' : '🤍'} {likesCount} Likes
              </button>
              <button onClick={handleShareBlog} className="btn-action">
                📤 Share
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="comments-section">
            <h2 className="comments-title">Comments ({comments.length})</h2>

            {user && (
              <form onSubmit={handleAddComment} className="comment-form">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write your comment..."
                  rows="3"
                  className="comment-textarea"
                ></textarea>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submittingComment}
                >
                  {submittingComment ? 'Posting...' : 'Post Comment'}
                </button>
              </form>
            )}

            {!user && (
              <div className="comment-login-prompt">
                <p>
                  <button
                    onClick={() => navigate('/login')}
                    className="btn btn-primary"
                  >
                    Login to comment
                  </button>
                </p>
              </div>
            )}

            <div className="comments-list">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <div key={comment._id} className="comment-item">
                    <div className="comment-header">
                      <img
                        src={comment.author.profileImage}
                        alt={comment.author.name}
                        className="comment-avatar"
                      />
                      <div className="comment-info">
                        <h4 className="comment-author">{comment.author.name}</h4>
                        <span className="comment-date">
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                      {user && user.id === comment.author._id && (
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          className="btn-delete-comment"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    <p className="comment-text">{comment.content}</p>
                  </div>
                ))
              ) : (
                <p className="no-comments">No comments yet. Be the first to comment!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogDetail;
