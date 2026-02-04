const express = require('express');
const Blog = require('../models/Blog');
const User = require('../models/User');
const Comment = require('../models/Comment');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Create blog (protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, tags, image } = req.body;

    // Validation
    if (!title || !content || !tags || tags.length === 0) {
      return res.status(400).json({ message: 'Title, content, and tags are required' });
    }

    if (tags.length > 5) {
      return res.status(400).json({ message: 'Maximum 5 tags allowed' });
    }

    const newBlog = new Blog({
      title,
      content,
      tags,
      image: image || 'https://via.placeholder.com/400x300',
      author: req.userId,
    });

    await newBlog.save();
    await newBlog.populate('author', 'name email profileImage');

    console.log('[v0] Blog created:', newBlog._id);

    res.status(201).json({
      message: 'Blog created successfully',
      blog: newBlog,
    });
  } catch (err) {
    console.log('[v0] Blog creation error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all blogs (with search by tag)
router.get('/', async (req, res) => {
  try {
    const { tag, search } = req.query;
    let query = {};

    if (tag) {
      query.tags = tag;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const blogs = await Blog.find(query)
      .populate('author', 'name email profileImage')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      message: 'Blogs fetched successfully',
      blogs,
    });
  } catch (err) {
    console.log('[v0] Fetch blogs error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get single blog
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('author', 'name email profileImage')
      .populate({
        path: 'likes',
        select: 'name',
      });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const comments = await Comment.find({ blog: req.params.id })
      .populate('author', 'name profileImage')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Blog fetched successfully',
      blog,
      comments,
    });
  } catch (err) {
    console.log('[v0] Fetch single blog error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update blog (protected - only author)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content, tags, image } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this blog' });
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.tags = tags || blog.tags;
    blog.image = image || blog.image;
    blog.updatedAt = Date.now();

    await blog.save();
    await blog.populate('author', 'name email profileImage');

    console.log('[v0] Blog updated:', blog._id);

    res.json({
      message: 'Blog updated successfully',
      blog,
    });
  } catch (err) {
    console.log('[v0] Blog update error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete blog (protected - only author)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this blog' });
    }

    // Delete all comments associated with this blog
    await Comment.deleteMany({ blog: req.params.id });

    await Blog.findByIdAndDelete(req.params.id);

    console.log('[v0] Blog deleted:', req.params.id);

    res.json({ message: 'Blog deleted successfully' });
  } catch (err) {
    console.log('[v0] Blog delete error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get blogs by author
router.get('/author/:authorId', async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.params.authorId })
      .populate('author', 'name email profileImage')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Author blogs fetched successfully',
      blogs,
    });
  } catch (err) {
    console.log('[v0] Fetch author blogs error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
