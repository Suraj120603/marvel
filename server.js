const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const moviesPath = path.join(__dirname, 'movies.json');
let movies = [];
try {
  const data = fs.readFileSync(moviesPath, 'utf8');
  movies = JSON.parse(data);
} catch (err) {
  console.error('Error loading movies.json:', err);
  movies = [];
}

app.get('/api/movies', (req, res) => {
  const sort = req.query.sort || 'release';
  let sorted = [...movies];
  if (sort === 'release') {
    sorted.sort((a, b) => a.release_order - b.release_order);
  } else if (sort === 'chrono') {
    sorted.sort((a, b) => a.chronological_order - b.chronological_order);
  }
  res.json(sorted);
});

app.get('/api/movies/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const movie = movies.find(m => m.id === id);
  if (movie) res.json(movie);
  else res.status(404).json({ error: 'Movie not found' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Marvel TV local server running at http://localhost:${PORT}`);
});

