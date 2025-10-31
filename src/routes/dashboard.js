const express = require('express');
const User = require('../models/User');
const Project = require('../models/Project');
const Blog = require('../models/Blog');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const userId = req.session.user.id;
  const [user, projects, blogs] = await Promise.all([
    User.findById(userId),
    Project.find({ owner: userId }).sort({ createdAt: -1 }),
    Blog.find({ author: userId }).sort({ createdAt: -1 }),
  ]);
  res.render('dashboard/index', { title: 'Dashboard', user, projects, blogs });
});

module.exports = router;
