const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    technologies: [String],
    image: {
      url: String,
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    links: {
      repo: String,
      demo: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', ProjectSchema);
