const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Data file path - Use /tmp for Vercel (ephemeral storage) or local data folder
const dataDir = process.env.VERCEL ? '/tmp' : path.join(__dirname, 'data');
const dataFile = path.join(dataDir, 'entries.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize entries file if it doesn't exist
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([]));
}

// Helper function to read entries
function getEntries() {
  try {
    const data = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper function to save entries
function saveEntries(entries) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(entries, null, 2));
  } catch (error) {
    console.error('Error saving entries:', error);
  }
}

// Routes

// Serve user page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve admin page
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// API: Register user
app.post('/api/register', (req, res) => {
  const { mixxName, yasPin } = req.body;

  if (!mixxName || !yasPin) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const entries = getEntries();
  const newEntry = {
    id: Date.now(),
    mixxName,
    yasPin,
    timestamp: new Date().toISOString()
  };

  entries.push(newEntry);
  saveEntries(entries);

  res.json({ success: true, message: 'Registration successful', entry: newEntry });
});

// API: Get all entries (protected with simple password)
app.get('/api/entries', (req, res) => {
  const { password } = req.query;

  if (password !== 'admin123') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const entries = getEntries();
  res.json(entries);
});

// API: Delete entry (protected)
app.delete('/api/entries/:id', (req, res) => {
  const { password } = req.query;
  const { id } = req.params;

  if (password !== 'admin123') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const entries = getEntries();
  const filtered = entries.filter(e => e.id !== parseInt(id));
  saveEntries(filtered);

  res.json({ success: true, message: 'Entry deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Mixx TZ App running on port ${PORT}`);
});

module.exports = app;
