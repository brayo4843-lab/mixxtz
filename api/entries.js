const fs = require('fs');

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
    res.setHeader('Access-Control-Allow-Methods', 'GET, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    try {
      const { password, id } = req.query;

      if (req.method === 'GET') {
        if (password !== 'admin123') {
          return res.status(401).json({ error: 'Unauthorized' });
        }
        const entries = getEntries();
        return res.status(200).json(entries);
      }

      if (req.method === 'DELETE') {
        if (password !== 'admin123') {
          return res.status(401).json({ error: 'Unauthorized' });
        }
        const entries = getEntries();
        const filtered = entries.filter(e => e.id !== parseInt(id));
        saveEntries(filtered);
        return res.status(200).json({ success: true });
      }

      return res.status(405).json({ error: 'Method not allowed' });
    } catch (error) {
      console.error('Error:', error);
      return res.status(500).json({ error: error.message });
    }
  };
} catch (error) {
  console.error('Module error:', error);
  module.exports = (req, res) => {
    res.status(500).json({ error: 'Server error' });
  };
}
