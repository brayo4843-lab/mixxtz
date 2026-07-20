import fs from 'fs';

const dataFile = '/tmp/entries.json';

function getEntries() {
  try {
    if (fs.existsSync(dataFile)) {
      const data = fs.readFileSync(dataFile, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading entries:', error);
  }
  return [];
}

function saveEntries(entries) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(entries, null, 2));
  } catch (error) {
    console.error('Error saving entries:', error);
  }
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { password } = req.query;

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

    const { id } = req.query;
    const entries = getEntries();
    const filtered = entries.filter(e => e.id !== parseInt(id));
    saveEntries(filtered);

    return res.status(200).json({ success: true, message: 'Entry deleted' });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
