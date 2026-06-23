const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a project title']
  },
  tag: {
    type: String,
    required: [true, 'Please add a project tag (e.g. Full Stack, AI Powered)']
  },
  desc: {
    type: String,
    required: [true, 'Please add a project description']
  },
  tech: {
    type: [String],
    required: true
  },
  color: {
    type: String,
    required: true
  },
  demoUrl: {
    type: String,
    default: '#'
  },
  githubUrl: {
    type: String,
    default: '#'
  },
  image: {
    type: String,
    required: false
  },
  detailedDesc: {
    type: String,
    required: false
  }
});

module.exports = mongoose.model('Project', ProjectSchema);
