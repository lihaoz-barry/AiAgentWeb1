const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint to proxy requests to n8n webhook
app.post('/api/chat', async (req, res) => {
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
    res.json(data);
  } catch (error) {
    console.error('Error communicating with n8n webhook:', error);
    res.status(500).json({
      error: 'Failed to communicate with n8n webhook',
      details: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server only if this file is run directly (not imported)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Open your browser and navigate to http://localhost:${PORT}`);
  });
}

// Export app for use in serverless functions or testing
module.exports = app;
