const express = require('express');
const Comment = require('../models/Comment');
const Blog = require('../models/Blog');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Add comment (protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { blogId, content } = req.body;

    if (!blogId || !content) {
      return res.status(400).json({ message: 'Blog ID and content are required' });
    }

    if (content.length < 1 || content.length > 500) {
      return res.status(400).json({ message: 'Comment must be between 1 and 500 characters' });
    }

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const newComment = new Comment({
      blog: blogId,
      author: req.userId,
      content,
    });

    await newComment.save();
    await newComment.populate('author', 'name profileImage');

    // Update comment count
    blog.commentsCount = (blog.commentsCount || 0) + 1;
    await blog.save();

    console.log('[v0] Comment added:', newComment._id);

    res.status(201).json({
      message: 'Comment added successfully',
      comment: newComment,
    });
  } catch (err) {
    console.log('[v0] Comment add error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get comments for a blog
router.get('/blog/:blogId', async (req, res) => {
  try {
    const comments = await Comment.find({ blog: req.params.blogId })
      .populate('author', 'name profileImage')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Comments fetched successfully',
      comments,
    });
  } catch (err) {
    console.log('[v0] Fetch comments error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete comment (protected - only author)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    const blogId = comment.blog;
    await Comment.findByIdAndDelete(req.params.id);

    // Update comment count
    const blog = await Blog.findById(blogId);
    if (blog) {
      blog.commentsCount = Math.max(0, (blog.commentsCount || 1) - 1);
      await blog.save();
    }

    console.log('[v0] Comment deleted:', req.params.id);

    res.json({ message: 'Comment deleted successfully' });
  } catch (err) {
    console.log('[v0] Comment delete error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
