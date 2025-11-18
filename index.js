const express = require('express');
const app = express();

app.use(express.json());

// Logging middleware to see incoming requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} → ${req.method} ${req.path}`);
  next();
});

app.post('/api/transform', (req, res) => {
  const { sentence } = req.body;
  if (typeof sentence !== 'string') return res.status(400).json({ error: 'Missing "sentence"' });

  const tokens = sentence.split(/\s+/).filter(Boolean);
  const word_count = tokens.length;

  const seen = new Set();
  const unique_words = [];
  for (const t of tokens) {
    const lower = t.toLowerCase();
    if (!seen.has(lower)) { seen.add(lower); unique_words.push(lower); }
  }

  const reversed_sentence = tokens.slice().reverse().join(' ');

  res.json({ word_count, unique_words, reversed_sentence });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
