const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Atlas API (using HTTP - no driver needed)
const MONGO_API_KEY = process.env.MONGO_API_KEY || 'test-key';
const MONGO_DATA_API = 'https://data.mongodb-api.com/app/mixxtz-api/endpoint/data/v1';

let entries = [];

// Routes
app.post('/api/register', async (req, res) => {
  try {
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
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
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

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

module.exports = app;
