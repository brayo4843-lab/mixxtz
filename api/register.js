module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { mixxName, yasPin } = req.body || {};

  if (!mixxName || !yasPin) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  return res.status(200).json({
    success: true,
    message: 'Registration successful',
    entry: {
      id: Date.now(),
      mixxName,
      yasPin,
      timestamp: new Date().toISOString()
    }
  });
};
