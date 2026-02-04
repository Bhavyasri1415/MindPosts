const express = require('express');
const Blog = require('../models/Blog');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Like a blog (protected)
router.post('/:blogId', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.blogId);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Check if user already liked
    const alreadyLiked = blog.likes.includes(req.userId);

    if (alreadyLiked) {
      // Unlike the blog
      blog.likes = blog.likes.filter((id) => id.toString() !== req.userId);
      blog.likesCount = Math.max(0, blog.likesCount - 1);
      await blog.save();

      console.log('[v0] Blog unliked:', req.params.blogId);

      return res.json({
        message: 'Blog unliked successfully',
        isLiked: false,
        likesCount: blog.likesCount,
      });
    }

    // Like the blog
    blog.likes.push(req.userId);
    blog.likesCount = blog.likes.length;
    await blog.save();

    console.log('[v0] Blog liked:', req.params.blogId);

    res.json({
      message: 'Blog liked successfully',
      isLiked: true,
      likesCount: blog.likesCount,
    });
  } catch (err) {
    console.log('[v0] Like error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Check if user liked a blog
router.get('/:blogId', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.blogId);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const isLiked = blog.likes.includes(req.userId);

    res.json({
      isLiked,
      likesCount: blog.likesCount,
    });
  } catch (err) {
    console.log('[v0] Check like error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
