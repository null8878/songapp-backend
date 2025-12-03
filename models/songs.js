const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  artist: {
    type: String,
    trim: true
  },
  popularity: {
    type: Number,
    min: 1,
    max: 10
  },
  releaseDate: {
    type: Date,
    default: Date.now
  },
  genre: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model('Song', songSchema);
