import React from 'react';
import { Link } from 'react-router-dom';
import './BlogCard.css';

function BlogCard({ blog }) {
  const truncateContent = (content, maxLength = 150) => {
    if (content.length > maxLength) {
      return content.substring(0, maxLength) + '...';
    }
    return content;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="blog-card">
      <img src={blog.image} alt={blog.title} className="blog-image" />
      <div className="blog-card-content">
        <h2 className="blog-title">
          <Link to={`/blog/${blog._id}`}>{blog.title}</Link>
        </h2>
        
        <div className="blog-meta">
          <span className="blog-author">By {blog.author.name}</span>
          <span className="blog-date">{formatDate(blog.createdAt)}</span>
        </div>

        <p className="blog-excerpt">{truncateContent(blog.content)}</p>

        <div className="blog-tags">
          {blog.tags.map((tag, index) => (
            <span key={index} className="tag-badge">
              #{tag}
            </span>
          ))}
        </div>

        <div className="blog-stats">
          <span className="stat">
            👁️ {blog.views || 0} views
          </span>
          <span className="stat">
            ❤️ {blog.likesCount || 0} likes
          </span>
          <span className="stat">
            💬 {blog.commentsCount || 0} comments
          </span>
        </div>

        <Link to={`/blog/${blog._id}`} className="btn-read-more">
          Read More
        </Link>
      </div>
    </div>
  );
}

export default BlogCard;
