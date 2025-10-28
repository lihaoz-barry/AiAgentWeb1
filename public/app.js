// DOM Elements
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const chatMessages = document.getElementById('chatMessages');
const webhookUrlInput = document.getElementById('webhookUrl');
const statusIndicator = document.getElementById('statusIndicator');
const charCount = document.getElementById('charCount');
const toggleConfigBtn = document.getElementById('toggleConfig');
const configContent = document.querySelector('.config-content');

// Authentication DOM Elements
const authMethodSelect = document.getElementById('authMethod');
const bearerFields = document.getElementById('bearerFields');
const basicFields = document.getElementById('basicFields');
const customFields = document.getElementById('customFields');
const hmacFields = document.getElementById('hmacFields');
const testConnectionBtn = document.getElementById('testConnectionBtn');
const testResult = document.getElementById('testResult');

// State
let isConnected = false;
let isSending = false;
let authConfig = {
    method: 'none',
    bearer: { token: '', headerName: '' },
    basic: { username: '', password: '' },
    custom: {},
    hmac: { secret: '', algorithm: 'sha256' }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial timestamp
    document.getElementById('initialTime').textContent = getCurrentTime();

    // Load saved webhook URL from localStorage
    const savedWebhookUrl = localStorage.getItem('n8nWebhookUrl');
    if (savedWebhookUrl) {
        webhookUrlInput.value = savedWebhookUrl;
        updateConnectionStatus(true);
    }

    // Load saved auth configuration
    const savedAuthConfig = loadAuthConfig();
    if (savedAuthConfig) {
        authConfig = savedAuthConfig;
        applyAuthConfig();
    }

    // Auth method selection
    authMethodSelect.addEventListener('change', handleAuthMethodChange);

    // Auth field changes - save config
    document.querySelectorAll('.auth-input, .auth-select, .auth-textarea').forEach(input => {
        input.addEventListener('change', updateAuthConfigFromUI);
    });

    // Test connection button
    testConnectionBtn.addEventListener('click', testConnection);

    // Auto-resize textarea
    messageInput.addEventListener('input', () => {
        autoResizeTextarea();
        updateCharCount();
    });

    // Handle Enter key (Shift+Enter for new line)
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send button click
    sendButton.addEventListener('click', sendMessage);

    // Webhook URL change
    webhookUrlInput.addEventListener('input', () => {
        const url = webhookUrlInput.value.trim();
        if (url) {
            localStorage.setItem('n8nWebhookUrl', url);
            updateConnectionStatus(true);
        } else {
            localStorage.removeItem('n8nWebhookUrl');
            updateConnectionStatus(false);
        }
    });

    // Toggle configuration panel
    toggleConfigBtn.addEventListener('click', () => {
        configContent.classList.toggle('hidden');
        toggleConfigBtn.textContent = configContent.classList.contains('hidden') ? 'Show' : 'Hide';
    });
});

// Auto-resize textarea
function autoResizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = messageInput.scrollHeight + 'px';
}

// Update character count
function updateCharCount() {
    const count = messageInput.value.length;
    charCount.textContent = `${count} character${count !== 1 ? 's' : ''}`;
}

// Update connection status
function updateConnectionStatus(connected) {
    isConnected = connected;

    if (connected) {
        statusIndicator.textContent = 'Connected';
        statusIndicator.className = 'status-connected';
        messageInput.disabled = false;
        sendButton.disabled = false;
    } else {
        statusIndicator.textContent = 'Not Connected';
        statusIndicator.className = 'status-disconnected';
        messageInput.disabled = true;
        sendButton.disabled = true;
    }
}

// Get current time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Add message to chat
function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    const messageParagraph = document.createElement('p');
    messageParagraph.textContent = content;
    messageContent.appendChild(messageParagraph);

    const messageTime = document.createElement('div');
    messageTime.className = 'message-time';
    messageTime.textContent = getCurrentTime();

    messageDiv.appendChild(messageContent);
    messageDiv.appendChild(messageTime);

    chatMessages.appendChild(messageDiv);
    scrollToBottom();

    return messageDiv;
}

// Add loading indicator
function addLoadingIndicator() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message bot-message';
    loadingDiv.id = 'loading-indicator';

    const loadingContent = document.createElement('div');
    loadingContent.className = 'loading-message';
    loadingContent.innerHTML = `
        <span>Thinking</span>
        <div class="loading-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    loadingDiv.appendChild(loadingContent);
    chatMessages.appendChild(loadingDiv);
    scrollToBottom();

    return loadingDiv;
}

// Remove loading indicator
function removeLoadingIndicator() {
    const loadingIndicator = document.getElementById('loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.remove();
    }
}

// Add error message
function addErrorMessage(error) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = `Error: ${error}`;
    chatMessages.appendChild(errorDiv);
    scrollToBottom();
}

// Scroll to bottom of chat
function scrollToBottom() {
    chatMessages.parentElement.scrollTop = chatMessages.parentElement.scrollHeight;
}

// Handle authentication method change
function handleAuthMethodChange() {
    const method = authMethodSelect.value;
    authConfig.method = method;

    // Hide all auth fields
    bearerFields.style.display = 'none';
    basicFields.style.display = 'none';
    customFields.style.display = 'none';
    hmacFields.style.display = 'none';
    testConnectionBtn.style.display = 'none';

    // Show appropriate fields
    if (method === 'bearer') {
        bearerFields.style.display = 'block';
        testConnectionBtn.style.display = 'block';
    } else if (method === 'basic') {
        basicFields.style.display = 'block';
        testConnectionBtn.style.display = 'block';
    } else if (method === 'custom') {
        customFields.style.display = 'block';
        testConnectionBtn.style.display = 'block';
    } else if (method === 'hmac') {
        hmacFields.style.display = 'block';
        testConnectionBtn.style.display = 'block';
    }

    saveAuthConfig(authConfig);
}

// Update auth config from UI fields
function updateAuthConfigFromUI() {
    const method = authMethodSelect.value;

    if (method === 'bearer') {
        authConfig.bearer.token = document.getElementById('bearerToken').value;
        authConfig.bearer.headerName = document.getElementById('bearerHeaderName').value;
    } else if (method === 'basic') {
        authConfig.basic.username = document.getElementById('basicUsername').value;
        authConfig.basic.password = document.getElementById('basicPassword').value;
    } else if (method === 'custom') {
        try {
            const customHeadersText = document.getElementById('customHeaders').value;
            if (customHeadersText) {
                authConfig.custom = JSON.parse(customHeadersText);
            }
        } catch (error) {
            console.error('Invalid JSON for custom headers:', error);
            addErrorMessage('Invalid JSON format for custom headers');
        }
    } else if (method === 'hmac') {
        authConfig.hmac.secret = document.getElementById('hmacSecret').value;
        authConfig.hmac.algorithm = document.getElementById('hmacAlgorithm').value;
    }

    saveAuthConfig(authConfig);
}

// Apply auth config to UI
function applyAuthConfig() {
    authMethodSelect.value = authConfig.method;

    // Set field values
    if (authConfig.bearer.token) {
        document.getElementById('bearerToken').value = authConfig.bearer.token;
    }
    if (authConfig.bearer.headerName) {
        document.getElementById('bearerHeaderName').value = authConfig.bearer.headerName;
    }
    if (authConfig.basic.username) {
        document.getElementById('basicUsername').value = authConfig.basic.username;
    }
    if (authConfig.basic.password) {
        document.getElementById('basicPassword').value = authConfig.basic.password;
    }
    if (authConfig.custom && Object.keys(authConfig.custom).length > 0) {
        document.getElementById('customHeaders').value = JSON.stringify(authConfig.custom, null, 2);
    }
    if (authConfig.hmac.secret) {
        document.getElementById('hmacSecret').value = authConfig.hmac.secret;
    }
    if (authConfig.hmac.algorithm) {
        document.getElementById('hmacAlgorithm').value = authConfig.hmac.algorithm;
    }

    // Trigger method change to show appropriate fields
    handleAuthMethodChange();
}

// Test connection with authentication
async function testConnection() {
    const webhookUrl = webhookUrlInput.value.trim();
    if (!webhookUrl) {
        testResult.textContent = 'Please enter a webhook URL first';
        testResult.className = 'test-result error';
        return;
    }

    // Validate auth config
    const validation = validateAuthConfig(authConfig);
    if (!validation.valid) {
        testResult.textContent = `Error: ${validation.error}`;
        testResult.className = 'test-result error';
        return;
    }

    testResult.textContent = 'Testing connection...';
    testResult.className = 'test-result';
    testResult.style.display = 'block';

    try {
        const testPayload = { message: 'Test connection from AI Chat Assistant' };
        const headers = await buildAuthHeaders(authConfig, testPayload);

        const response = await fetch('/api/chat', {
            method: 'POST',
            headers,
            body: JSON.stringify({
                message: testPayload.message,
                n8nWebhookUrl: webhookUrl,
                authHeaders: headers
            })
        });

        if (response.ok) {
            testResult.textContent = '✓ Connection successful! Authentication is working.';
            testResult.className = 'test-result success';
        } else {
            const error = await response.json();
            testResult.textContent = `✗ Connection failed: ${error.error || response.statusText}`;
            testResult.className = 'test-result error';
        }
    } catch (error) {
        testResult.textContent = `✗ Connection failed: ${error.message}`;
        testResult.className = 'test-result error';
    }
}

// Send message
async function sendMessage() {
    if (isSending || !isConnected) return;

    const message = messageInput.value.trim();
    if (!message) return;

    const webhookUrl = webhookUrlInput.value.trim();
    if (!webhookUrl) {
        addErrorMessage('Please enter a valid n8n webhook URL');
        return;
    }

    // Update UI
    isSending = true;
    sendButton.disabled = true;
    messageInput.disabled = true;
    statusIndicator.textContent = 'Sending...';
    statusIndicator.className = 'status-sending';

    // Add user message
    addMessage(message, true);

    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    updateCharCount();

    // Show loading indicator
    const loadingIndicator = addLoadingIndicator();

    try {
        // Build authentication headers
        const payload = { message: message };
        const headers = await buildAuthHeaders(authConfig, payload);

        // Send request to backend
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers,
            body: JSON.stringify({
                message: message,
                n8nWebhookUrl: webhookUrl,
                authHeaders: headers
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Remove loading indicator
        removeLoadingIndicator();

        // Add bot response
        // The response structure may vary depending on your n8n workflow
        // Adjust this based on your actual n8n webhook response
        let botMessage = 'Received response from n8n';

        if (typeof data === 'string') {
            botMessage = data;
        } else if (data.response) {
            botMessage = data.response;
        } else if (data.message) {
            botMessage = data.message;
        } else if (data.output) {
            botMessage = data.output;
        } else {
            // If the response is an object, stringify it
            botMessage = JSON.stringify(data, null, 2);
        }

        addMessage(botMessage, false);

    } catch (error) {
        console.error('Error:', error);
        removeLoadingIndicator();
        addErrorMessage(error.message || 'Failed to send message. Please check your webhook URL and try again.');
    } finally {
        // Reset UI state
        isSending = false;
        messageInput.disabled = false;
        sendButton.disabled = false;
        statusIndicator.textContent = 'Connected';
        statusIndicator.className = 'status-connected';
        messageInput.focus();
    }
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isConnected) {
        messageInput.focus();
    }
});
