const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a skill name'],
    unique: true
  },
  pct: {
    type: Number,
    required: [true, 'Please add a percentage (0-100)'],
    min: 0,
    max: 100
  },
  color: {
    type: String,
    required: [true, 'Please add a hex or rgb color code']
  }
});

module.exports = mongoose.model('Skill', SkillSchema);
