const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store (for demo)
let entries = [];

// API Routes
app.post('/api/register', (req, res) => {
  const { mixxName, yasPin } = req.body;

  if (!mixxName || !yasPin) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  const entry = {
    id: Date.now(),
    mixxName,
    yasPin,
    timestamp: new Date().toISOString()
  };

  entries.push(entry);
  res.json({ success: true, message: 'Success', entry });
});

app.get('/api/entries', (req, res) => {
  const { password } = req.query;
  if (password !== 'admin123') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  res.json(entries);
});

app.delete('/api/entries/:id', (req, res) => {
  const { password } = req.query;
  if (password !== 'admin123') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const { id } = req.params;
  entries = entries.filter(e => e.id !== parseInt(id));
  res.json({ success: true });
});

// Serve HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

module.exports = app;
