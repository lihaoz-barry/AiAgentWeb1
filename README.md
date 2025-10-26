# AI Chat Web Application

A simple, elegant chat web application that integrates with n8n webhook for AI-powered conversations.

## Features

- Clean and modern chat interface
- Real-time message exchange with n8n webhook
- Responsive design that works on desktop and mobile
- Message history with timestamps
- Character counter and connection status
- Auto-resizing text input
- Loading indicators and error handling
- Local storage for webhook URL persistence

## Tech Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Backend**: Node.js with Express
- **Integration**: n8n Webhook

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- An active n8n instance with a webhook configured

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

## Configuration

### Setting up n8n Webhook

1. Create a new workflow in n8n
2. Add a Webhook node as the trigger
3. Configure the webhook to accept POST requests
4. Set up your AI processing nodes (e.g., OpenAI, Claude, etc.)
5. Return the response in JSON format with a field like `response`, `message`, or `output`
6. Copy the webhook URL

Example n8n workflow response format:
```json
{
  "response": "Your AI response here"
}
```

## Running the Application

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Enter your n8n webhook URL in the configuration panel

4. Start chatting!

## Project Structure

```
AiAgentWeb1/
├── public/
│   ├── index.html      # Main HTML file
│   ├── style.css       # Stylesheet
│   └── app.js          # Frontend JavaScript
├── server.js           # Express server
├── package.json        # Project dependencies
├── README.md           # This file
└── claude.md           # Project context for Claude
```

## API Endpoints

### POST /api/chat
Sends a message to the n8n webhook and returns the response.

**Request Body:**
```json
{
  "message": "User's message",
  "n8nWebhookUrl": "https://your-n8n-instance.com/webhook/your-id"
}
```

**Response:**
```json
{
  "response": "AI response from n8n"
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-10-26T15:00:00.000Z"
}
```

## Customization

### Changing the Port

You can change the port by setting the `PORT` environment variable:

```bash
PORT=8080 npm start
```

### Styling

Edit `public/style.css` to customize the appearance of the chat interface.

### Response Handling

The app expects the n8n webhook to return a JSON response. If your webhook returns a different format, modify the response handling in `public/app.js` around line 180:

```javascript
let botMessage = 'Received response from n8n';

if (typeof data === 'string') {
    botMessage = data;
} else if (data.response) {
    botMessage = data.response;
} else if (data.message) {
    botMessage = data.message;
}
```

## Troubleshooting

### "Failed to communicate with n8n webhook"

- Verify your n8n webhook URL is correct
- Ensure your n8n workflow is active
- Check if the webhook accepts POST requests
- Verify CORS settings if n8n is on a different domain

### Server won't start

- Make sure port 3000 is not in use
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (should be v14+)

## Security Considerations

- The webhook URL is stored in the browser's localStorage
- For production use, consider:
  - Adding authentication
  - Implementing rate limiting
  - Using environment variables for sensitive configuration
  - Adding HTTPS support
  - Implementing input validation and sanitization

## Future Enhancements

- Message persistence with a database
- User authentication
- Multiple chat sessions
- File upload support
- Markdown rendering for bot responses
- Voice input
- Dark mode toggle

## License

MIT

## Contributing

Feel free to submit issues and pull requests!

## Support

For questions or issues, please open an issue on the repository.
