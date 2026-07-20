const fs = require('fs');
const path = require('path');

try {
  const dataFile = '/tmp/entries.json';

  function getEntries() {
    try {
      if (fs.existsSync(dataFile)) {
        const data = fs.readFileSync(dataFile, 'utf8');
        return JSON.parse(data);
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  function saveEntries(entries) {
    try {
      fs.writeFileSync(dataFile, JSON.stringify(entries, null, 2));
    } catch (e) {
      console.error('Save error:', e);
    }
  }

  module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    if (req.method === 'POST') {
      try {
        const { mixxName, yasPin } = req.body || {};

        if (!mixxName || !yasPin) {
          return res.status(400).json({ error: 'Missing fields' });
        }

        const entries = getEntries();
        const newEntry = {
          id: Date.now(),
          mixxName: String(mixxName),
          yasPin: String(yasPin),
          timestamp: new Date().toISOString()
        };

        entries.push(newEntry);
        saveEntries(entries);

        return res.status(200).json({ success: true, message: 'Success', entry: newEntry });
      } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({ error: error.message });
      }
    }

    return res.status(405).json({ error: 'Method not allowed' });
  };
} catch (error) {
  console.error('Module error:', error);
  module.exports = (req, res) => {
    res.status(500).json({ error: 'Server error' });
  };
}
