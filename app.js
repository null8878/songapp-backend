const express = require('express');
const cors = require('cors');
require('./db');
const Song = require('./models/songs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function normalizeGenres(genres) {
  if (Array.isArray(genres)) return genres.map(g => g.trim()).filter(Boolean);
  if (typeof genres === 'string') {
    return genres.split(',').map(g => g.trim()).filter(Boolean);
  }
  return [];
}

app.get('/api/songs', async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch songs' });
  }
});

app.get('/api/songs/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ error: 'Song not found' });
    res.json(song);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch song' });
  }
});

app.post('/api/songs', async (req, res) => {
  try {
    const { title, artist, popularity, releaseDate, genre } = req.body;
    const newSong = new Song({
      title,
      artist,
      popularity,
      releaseDate,
      genre: normalizeGenres(genre)
    });
    const savedSong = await newSong.save();
    res.status(201).json(savedSong);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/songs/:id', async (req, res) => {
  try {
    const { title, artist, popularity, releaseDate, genre } = req.body;
    const updated = await Song.findByIdAndUpdate(
      req.params.id,
      {
        title,
        artist,
        popularity,
        releaseDate,
        genre: normalizeGenres(genre)
      },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Song not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/songs/:id', async (req, res) => {
  try {
    const deleted = await Song.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Song not found' });
    res.json({ message: 'Song deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete song' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
