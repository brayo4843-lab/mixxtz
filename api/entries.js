module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { password } = req.query;

  if (req.method === 'GET') {
    if (password !== 'admin123') {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return res.status(200).json([]);
  }

  if (req.method === 'DELETE') {
    if (password !== 'admin123') {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
