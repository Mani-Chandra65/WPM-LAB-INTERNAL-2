const express = require('express');
const User = require('../models/User');
const Project = require('../models/Project');
const Blog = require('../models/Blog');

const router = express.Router();

router.get('/:username', async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return res.status(404).render('404', { title: 'Not Found' });
  const [projects, blogs] = await Promise.all([
    Project.find({ owner: user._id }).sort({ createdAt: -1 }),
    Blog.find({ author: user._id }).sort({ createdAt: -1 }),
  ]);
  res.render('portfolio/show', { title: `${user.username} | Portfolio`, user, projects, blogs });
});

module.exports = router;
