const express = require('express');
const Project = require('../models/Project');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/new', requireAuth, (req, res) => {
  res.render('projects/new', { title: 'New Project' });
});

router.post('/', requireAuth, async (req, res) => {
  const { title, description, technologies, repo, demo } = req.body;
  await Project.create({
    title,
    description,
    technologies: (technologies || '').split(',').map(s => s.trim()).filter(Boolean),
    owner: req.session.user.id,
    links: { repo, demo },
  });
  res.redirect('/dashboard');
});

router.get('/:id/edit', requireAuth, async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project || project.owner.toString() !== req.session.user.id) return res.redirect('/dashboard');
  res.render('projects/edit', { title: 'Edit Project', project });
});

router.post('/:id', requireAuth, async (req, res) => {
  const { title, description, technologies, repo, demo } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project || project.owner.toString() !== req.session.user.id) return res.redirect('/dashboard');
  project.title = title;
  project.description = description;
  project.technologies = (technologies || '').split(',').map(s => s.trim()).filter(Boolean);
  project.links = { repo, demo };
  await project.save();
  res.redirect('/dashboard');
});

router.post('/:id/delete', requireAuth, async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project && project.owner.toString() === req.session.user.id) {
    await project.deleteOne();
  }
  res.redirect('/dashboard');
});

module.exports = router;
