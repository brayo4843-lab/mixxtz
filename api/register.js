import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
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

  if (req.method === 'POST') {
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

    return res.status(200).json({ success: true, message: 'Registration successful', entry: newEntry });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
