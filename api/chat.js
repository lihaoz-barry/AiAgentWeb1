// Vercel Serverless Function for /api/chat
const { logRequest, logResponse, logError } = require('../utils/logger');

module.exports = async (req, res) => {
  const startTime = logRequest(req);
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    logResponse(req, 200, startTime);
    return;
  }

  // Only allow POST
  if (req.method !== 'POST') {
    logResponse(req, 405, startTime);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, n8nWebhookUrl } = req.body;

    if (!message) {
      logResponse(req, 400, startTime, { error: 'Message is required' });
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!n8nWebhookUrl) {
      logResponse(req, 400, startTime, { error: 'n8n webhook URL is required' });
      return res.status(400).json({ error: 'n8n webhook URL is required' });
    }

    // Forward the request to n8n webhook
    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`n8n webhook returned status: ${response.status}`);
    }

    const data = await response.json();
    logResponse(req, 200, startTime);
    res.status(200).json(data);
  } catch (error) {
    logError(req, error, startTime);
    res.status(500).json({
      error: 'Failed to communicate with n8n webhook',
      details: error.message
    });
  }
};
