const express = require('express');
const Blog = require('../models/Blog');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/new', requireAuth, (req, res) => {
  res.render('blogs/new', { title: 'New Blog' });
});

router.post('/', requireAuth, async (req, res) => {
  const { title, content, tags } = req.body;
  await Blog.create({
    title,
    content,
    tags: (tags || '').split(',').map(s => s.trim()).filter(Boolean),
    author: req.session.user.id,
  });
  res.redirect('/dashboard');
});

router.get('/:id/edit', requireAuth, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog || blog.author.toString() !== req.session.user.id) return res.redirect('/dashboard');
  res.render('blogs/edit', { title: 'Edit Blog', blog });
});

router.post('/:id', requireAuth, async (req, res) => {
  const { title, content, tags } = req.body;
  const blog = await Blog.findById(req.params.id);
  if (!blog || blog.author.toString() !== req.session.user.id) return res.redirect('/dashboard');
  blog.title = title;
  blog.content = content;
  blog.tags = (tags || '').split(',').map(s => s.trim()).filter(Boolean);
  await blog.save();
  res.redirect('/dashboard');
});

router.post('/:id/delete', requireAuth, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog && blog.author.toString() === req.session.user.id) {
    await blog.deleteOne();
  }
  res.redirect('/dashboard');
});

module.exports = router;
