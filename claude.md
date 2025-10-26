# AI Chat Web Application - Project Context

## Project Overview

This is a lightweight, browser-based chat application that enables users to interact with AI services through n8n webhooks. The application features a clean, modern UI and real-time message exchange capabilities.

## Architecture

### Frontend (public/)
- **index.html**: Main HTML structure with chat interface, configuration panel, and input area
- **style.css**: Complete styling with responsive design, animations, and modern UI components
- **app.js**: Client-side JavaScript handling user interactions, API calls, and UI updates

### Backend (server.js)
- Express server serving static files
- API endpoint `/api/chat` that proxies requests to n8n webhook
- CORS enabled for cross-origin requests
- Health check endpoint at `/api/health`

## Key Components

### Chat Interface
- Message display area with user/bot message differentiation
- Auto-scrolling to latest messages
- Timestamp display for each message
- Loading indicators during API calls
- Error message display

### Configuration Panel
- Collapsible panel for webhook URL configuration
- LocalStorage persistence for webhook URL
- Connection status indicator
- Toggle show/hide functionality

### Input Area
- Auto-resizing textarea
- Character counter
- Send button with SVG icon
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- Disabled state when not connected

## Data Flow

1. User enters message in textarea
2. Click send button or press Enter
3. Frontend sends POST request to `/api/chat` with message and webhook URL
4. Backend proxies request to n8n webhook
5. n8n processes the request through its workflow
6. Response returns to backend
7. Backend sends response to frontend
8. Frontend renders the response in chat interface

## n8n Integration

The application expects n8n to:
- Accept POST requests to the webhook URL
- Receive JSON body with `message` field
- Return JSON response with one of these fields:
  - `response`
  - `message`
  - `output`
  - Or any JSON structure (will be stringified)

Example n8n workflow:
```
Webhook (POST) → AI Node (OpenAI/Claude/etc) → Response Node
```

## Styling Features

- Gradient backgrounds (purple theme)
- Smooth animations and transitions
- Responsive design (mobile and desktop)
- Custom scrollbar styling
- Loading animations with bouncing dots
- Hover effects on interactive elements
- Color-coded status indicators

## State Management

The application maintains state for:
- `isConnected`: Whether webhook URL is configured
- `isSending`: Whether a message is currently being sent
- Webhook URL stored in localStorage
- Message history displayed in DOM

## Error Handling

- Input validation for empty messages
- Webhook URL validation
- Network error handling
- n8n response error handling
- User-friendly error messages

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript features
- Fetch API for HTTP requests
- LocalStorage API for persistence
- CSS Grid and Flexbox for layout

## File Locations

All file paths use absolute Windows paths starting from:
```
C:\Users\Barry\Repos\AiAgentWeb1\
```

## Development Workflow

1. Modify files as needed
2. Restart server: `npm start`
3. Refresh browser to see changes (no build step required)

## Common Modifications

### Adding New Features
- UI changes: Edit `public/index.html` and `public/style.css`
- Logic changes: Edit `public/app.js`
- Server changes: Edit `server.js`

### Response Format Changes
Modify the response handling in `app.js` around lines 180-195 to match your n8n workflow output format.

### Styling Changes
The main color theme is defined by:
- Primary gradient: `#667eea` to `#764ba2`
- Background colors, message bubbles, and buttons use this gradient
- Status indicators: green (connected), red (disconnected), orange (sending)

## Testing

### Manual Testing Checklist
- [ ] Server starts without errors
- [ ] Page loads correctly
- [ ] Webhook URL can be entered and saved
- [ ] Messages can be sent
- [ ] Responses are displayed
- [ ] Error handling works
- [ ] Mobile responsive design works
- [ ] LocalStorage persists webhook URL

### Test n8n Webhook
Create a simple n8n workflow:
1. Webhook node (POST)
2. Set node to return: `{"response": "Test response"}`
3. Use the webhook URL in the app

## Dependencies

- **express**: Web server framework
- **cors**: Cross-origin resource sharing middleware

No frontend dependencies (vanilla JavaScript).

## Environment

- **Platform**: Windows
- **Node.js**: Latest stable version
- **Default Port**: 3000

## Security Notes

- Webhook URL stored client-side (not secure for production)
- No authentication implemented
- No rate limiting
- No input sanitization beyond basic trim()
- Consider adding these features for production use

## Performance Considerations

- Static files served directly by Express
- No database queries (stateless)
- Minimal JavaScript bundle
- CSS animations use GPU acceleration
- Auto-scrolling optimized to run after DOM updates

## Future Enhancement Ideas

- Add message persistence
- Implement user authentication
- Add file upload capability
- Support markdown rendering
- Add voice input
- Implement dark mode
- Add typing indicators
- Support multiple chat sessions
- Add export chat history feature
