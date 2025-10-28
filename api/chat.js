// Vercel Serverless Function for /api/chat
module.exports = async (req, res) => {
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
    return;
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, n8nWebhookUrl, authHeaders } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!n8nWebhookUrl) {
      return res.status(400).json({ error: 'n8n webhook URL is required' });
    }

    // Build headers for n8n webhook request
    const headers = {
      'Content-Type': 'application/json',
      ...authHeaders  // Include authentication headers if provided
    };

    // Forward the request to n8n webhook
    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`n8n webhook returned status: ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error communicating with n8n webhook:', error);
    res.status(500).json({
      error: 'Failed to communicate with n8n webhook',
      details: error.message
    });
  }
};
