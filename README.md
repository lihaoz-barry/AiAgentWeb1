# AI Chat Web Application 🤖

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

A simple, elegant chat web application that integrates with n8n webhooks for AI-powered conversations.

**[Live Demo](#) • [Documentation](#features) • [Report Bug](https://github.com/lihaoz-barry/AiAgentWeb1/issues) • [Request Feature](https://github.com/lihaoz-barry/AiAgentWeb1/issues)**

</div>

---

## 🚀 Quick Deploy

Deploy your own instance in seconds:

<div align="center">

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/lihaoz-barry/AiAgentWeb1&project-name=ai-chat-web&repository-name=ai-chat-web)

**One-click deployment • Free tier available • Global CDN • Auto SSL**

</div>

<details>
<summary><b>Other Deployment Options</b></summary>

| Platform | Deploy | Free Tier | Auto Deploy |
|----------|--------|-----------|-------------|
| **Vercel** | [![Deploy](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/lihaoz-barry/AiAgentWeb1) | ✅ Yes | ✅ Yes |
| **Railway** | [Deploy Guide](#railway) | ✅ Yes | ✅ Yes |
| **Render** | [Deploy Guide](#render) | ✅ Yes | ✅ Yes |
| **Docker** | [Deploy Guide](#docker) | N/A | N/A |
| **Fly.io** | [Deploy Guide](#flyio) | ✅ Limited | ✅ Yes |

</details>

---

## ✨ Features

<table>
<tr>
<td>

🎨 **Modern UI**
- Clean, responsive design
- Smooth animations
- Mobile-friendly interface
- Purple gradient theme

</td>
<td>

⚡ **Real-time Chat**
- Instant message exchange
- Auto-scrolling messages
- Typing indicators
- Timestamp display

</td>
</tr>
<tr>
<td>

🔌 **n8n Integration**
- Easy webhook configuration
- Flexible AI backend
- Custom workflow support
- Error handling

</td>
<td>

🚀 **Flexible Deployment**
- Docker support
- Serverless ready
- One-click deploys
- Multi-platform compatible

</td>
</tr>
</table>

---

## 📸 Screenshots

<div align="center">

> **Note:** Add screenshots of your application here

| Chat Interface | Configuration Panel |
|----------------|---------------------|
| ![Chat](https://via.placeholder.com/400x300?text=Chat+Interface) | ![Config](https://via.placeholder.com/400x300?text=Configuration) |

</div>

---

## 🎯 Quick Start

### Prerequisites

- **Node.js** 18+ (for local development)
- **n8n instance** with a webhook configured
- Or use **Docker** (no Node.js required)

### 3-Step Setup

```bash
# 1. Clone the repository
git clone https://github.com/lihaoz-barry/AiAgentWeb1.git
cd AiAgentWeb1

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

Open [http://localhost:3000](http://localhost:3000) and enter your n8n webhook URL!

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology |
|-------|------------|
| **Frontend** | Vanilla HTML, CSS, JavaScript |
| **Backend** | Node.js, Express.js |
| **Integration** | n8n Webhooks |
| **Deployment** | Docker, Vercel, Railway, Render |

</div>

**Why this stack?**
- ✅ Zero framework overhead
- ✅ Easy to understand and modify
- ✅ Fast loading times
- ✅ Works everywhere

---

## 📦 Project Structure

```
AiAgentWeb1/
├── 📁 api/                    # Vercel serverless functions
│   ├── chat.js               # Chat endpoint (serverless)
│   └── health.js             # Health check (serverless)
├── 📁 public/                 # Static frontend files
│   ├── index.html            # Main HTML
│   ├── style.css             # Styles
│   └── app.js                # Client JavaScript
├── 📄 server.js              # Express server (traditional)
├── 🐳 Dockerfile             # Docker configuration
├── 🐳 docker-compose.yml     # Docker Compose setup
├── ⚙️ vercel.json            # Vercel configuration
└── 📦 package.json           # Dependencies
```

---

## 🔧 Configuration

### Setting up n8n Webhook

1. **Create a workflow in n8n**
2. **Add a Webhook node** (set to POST)
3. **Add AI processing** (OpenAI, Claude, etc.)
4. **Return JSON response:**

```json
{
  "response": "Your AI response here"
}
```

5. **Copy the webhook URL**
6. **Paste it in the app's configuration panel**
7. **(Optional)** Configure authentication if your webhook requires it

---

## 🔐 Authentication

The application supports multiple authentication methods to secure your n8n webhook communications.

### Supported Methods

#### 1. API Key / Bearer Token
Add API key or bearer token to request headers.

**Configuration:**
- **Bearer Token**: Your API key or token
- **Header Name** (optional): Custom header name (default: `Authorization`)

**Example:**
```
Authorization: Bearer your-token-here
```

Or with custom header:
```
X-API-Key: your-key-here
```

#### 2. Basic Authentication
Username and password with Base64 encoding.

**Configuration:**
- **Username**: Your username
- **Password**: Your password

**Result:**
```
Authorization: Basic dXNlcm5hbWU6cGFzc3dvcmQ=
```

#### 3. Custom Headers
Add any custom headers for authentication.

**Configuration (JSON):**
```json
{
  "X-API-Key": "your-api-key",
  "X-Custom-Auth": "custom-value",
  "X-Request-ID": "12345"
}
```

#### 4. HMAC Signature
Sign requests with a shared secret to verify authenticity.

**Configuration:**
- **HMAC Secret**: Shared secret key
- **Algorithm**: SHA-256, SHA-512, or SHA-1

**Headers Added:**
```
X-HMAC-Signature: <calculated-signature>
X-HMAC-Algorithm: sha256
X-HMAC-Timestamp: <unix-timestamp>
```

### Configuration Steps

1. Open the **Configuration** panel
2. Scroll to **Authentication** section
3. Select your authentication method
4. Enter required credentials
5. Click **Test Connection** to verify
6. Your settings are saved automatically

### Security Notes

⚠️ **Important Security Considerations:**

- **localStorage Warning**: Auth credentials are stored in browser localStorage (not encrypted)
- **Production Use**: For production, consider:
  - Server-side credential storage
  - Environment variables for secrets
  - OAuth 2.0 for user authentication
  - HTTPS/TLS for all communications
- **Credential Rotation**: Regularly rotate API keys and secrets
- **Minimal Permissions**: Use credentials with minimal required permissions

### Testing Authentication

Use the **Test Connection** button to verify your authentication setup before sending real messages. This will:
1. Validate your configuration
2. Send a test request to your webhook
3. Display success or error message

<details>
<summary><b>Example n8n Workflow</b></summary>

```
Webhook (POST)
  ↓
Function Node (optional data transformation)
  ↓
OpenAI/Claude Node (AI processing)
  ↓
Respond to Webhook (return JSON)
```

</details>

---

## 🚢 Deployment

### Vercel (Serverless)

**One-Click Deploy:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/lihaoz-barry/AiAgentWeb1&project-name=ai-chat-web&repository-name=ai-chat-web)

**Or via CLI:**

```bash
npm i -g vercel
vercel
```

✅ **Automatic configuration detection**
✅ **Free tier: 100GB bandwidth/month**
✅ **Global CDN + Auto SSL**

---

### Docker

**Using Docker Compose (Recommended):**

```bash
# Start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

**Using Docker directly:**

```bash
# Build
docker build -t ai-chat-web .

# Run
docker run -d -p 3000:3000 --name ai-chat-web ai-chat-web

# View logs
docker logs -f ai-chat-web
```

---

### Railway

```bash
# Install CLI
npm i -g @railway/cli

# Deploy
railway login
railway init
railway up
```

Or connect your GitHub repo at [railway.app](https://railway.app)

---

### Render

1. Go to [render.com](https://render.com)
2. Connect your GitHub repository
3. Select **Web Service**
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Create Web Service**

---

### Fly.io

```bash
# Install CLI
curl -L https://fly.io/install.sh | sh

# Deploy
fly launch
fly deploy
```

---

## 🎨 Customization

### Change Port

```bash
PORT=8080 npm start
```

### Modify Theme

Edit `public/style.css`:

```css
/* Primary gradient colors */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Custom Response Handling

Edit `public/app.js` around line 180:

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

---

## 📡 API Reference

### POST `/api/chat`

Send a message to the n8n webhook.

**Request:**
```json
{
  "message": "Hello AI!",
  "n8nWebhookUrl": "https://your-n8n-instance.com/webhook/xxx"
}
```

**Response:**
```json
{
  "response": "AI response from n8n"
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-10-27T10:00:00.000Z"
}
```

---

## 🐛 Troubleshooting

<details>
<summary><b>"Failed to communicate with n8n webhook"</b></summary>

**Possible causes:**
- ❌ Webhook URL is incorrect
- ❌ n8n workflow is inactive
- ❌ Webhook doesn't accept POST requests
- ❌ CORS issues (n8n on different domain)

**Solutions:**
- ✅ Verify webhook URL in n8n
- ✅ Activate the workflow
- ✅ Check webhook settings (POST method)
- ✅ Enable CORS in n8n settings

</details>

<details>
<summary><b>Server won't start</b></summary>

**Possible causes:**
- ❌ Port 3000 already in use
- ❌ Dependencies not installed
- ❌ Wrong Node.js version

**Solutions:**
- ✅ Use different port: `PORT=8080 npm start`
- ✅ Run `npm install`
- ✅ Update Node.js to v18+

</details>

<details>
<summary><b>Docker container not starting</b></summary>

**Solutions:**
```bash
# Check logs
docker logs ai-chat-web

# Rebuild
docker-compose up -d --build

# Check port conflicts
docker ps
```

</details>

---

## 🔒 Security Considerations

> **⚠️ Important:** This is a development/demo application. For production use:

- 🔐 Add user authentication
- 🚦 Implement rate limiting
- 🔑 Use environment variables for secrets
- 🛡️ Add input validation and sanitization
- 🔒 Enable HTTPS
- 📝 Implement request logging
- 🎯 Sanitize webhook URLs in logs

---

## 🗺️ Roadmap

- [ ] Message persistence (database integration)
- [ ] User authentication (OAuth, JWT)
- [ ] Multiple chat sessions
- [ ] File upload support
- [ ] Markdown rendering for bot responses
- [ ] Voice input
- [ ] Dark mode toggle
- [ ] Request logging middleware
- [ ] Rate limiting
- [ ] Export chat history

See [open issues](https://github.com/lihaoz-barry/AiAgentWeb1/issues) for a full list of proposed features.

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💖 Support

If you find this project helpful:

- ⭐ **Star** this repository
- 🐛 [Report bugs](https://github.com/lihaoz-barry/AiAgentWeb1/issues)
- 💡 [Suggest features](https://github.com/lihaoz-barry/AiAgentWeb1/issues)
- 🔀 Submit Pull Requests

---

## 📞 Contact

**Project Link:** [https://github.com/lihaoz-barry/AiAgentWeb1](https://github.com/lihaoz-barry/AiAgentWeb1)

**Issues:** [https://github.com/lihaoz-barry/AiAgentWeb1/issues](https://github.com/lihaoz-barry/AiAgentWeb1/issues)

---

<div align="center">

**Made with ❤️ for the n8n community**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/lihaoz-barry/AiAgentWeb1&project-name=ai-chat-web&repository-name=ai-chat-web)

⭐ **Star us on GitHub — it motivates us a lot!**

</div>
