/**
 * Authentication Helper Module
 * Handles various authentication methods for webhook communication
 */

/**
 * Generate HMAC signature for request
 * @param {string} secret - HMAC secret key
 * @param {object} payload - Request payload to sign
 * @param {string} algorithm - Hash algorithm (sha256, sha512, sha1)
 * @returns {Promise<string>} - Hex encoded signature
 */
async function generateHMACSignature(secret, payload, algorithm = 'sha256') {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(secret);
    const messageData = encoder.encode(JSON.stringify(payload));

    // Import the key
    const key = await crypto.subtle.importKey(
        'raw',
        keyData,
        {
            name: 'HMAC',
            hash: { name: `SHA-${algorithm.replace('sha', '')}` }
        },
        false,
        ['sign']
    );

    // Sign the message
    const signature = await crypto.subtle.sign('HMAC', key, messageData);

    // Convert to hex string
    return Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

/**
 * Build authentication headers based on auth configuration
 * @param {object} authConfig - Authentication configuration
 * @param {object} payload - Request payload (for HMAC)
 * @returns {Promise<object>} - Headers object
 */
async function buildAuthHeaders(authConfig, payload = null) {
    const headers = {
        'Content-Type': 'application/json'
    };

    switch (authConfig.method) {
        case 'bearer':
            if (authConfig.bearer.token) {
                const headerName = authConfig.bearer.headerName || 'Authorization';
                if (headerName === 'Authorization') {
                    headers[headerName] = `Bearer ${authConfig.bearer.token}`;
                } else {
                    headers[headerName] = authConfig.bearer.token;
                }
            }
            break;

        case 'basic':
            if (authConfig.basic.username && authConfig.basic.password) {
                const credentials = btoa(
                    `${authConfig.basic.username}:${authConfig.basic.password}`
                );
                headers['Authorization'] = `Basic ${credentials}`;
            }
            break;

        case 'custom':
            if (authConfig.custom && typeof authConfig.custom === 'object') {
                Object.assign(headers, authConfig.custom);
            }
            break;

        case 'hmac':
            if (authConfig.hmac.secret && payload) {
                const timestamp = Date.now();
                const signature = await generateHMACSignature(
                    authConfig.hmac.secret,
                    { ...payload, timestamp },
                    authConfig.hmac.algorithm
                );
                headers['X-HMAC-Signature'] = signature;
                headers['X-HMAC-Algorithm'] = authConfig.hmac.algorithm;
                headers['X-HMAC-Timestamp'] = timestamp.toString();
            }
            break;

        case 'none':
        default:
            // No authentication
            break;
    }

    return headers;
}

/**
 * Validate authentication configuration
 * @param {object} authConfig - Authentication configuration
 * @returns {object} - { valid: boolean, error: string }
 */
function validateAuthConfig(authConfig) {
    switch (authConfig.method) {
        case 'bearer':
            if (!authConfig.bearer.token) {
                return { valid: false, error: 'Bearer token is required' };
            }
            break;

        case 'basic':
            if (!authConfig.basic.username || !authConfig.basic.password) {
                return { valid: false, error: 'Username and password are required' };
            }
            break;

        case 'custom':
            if (typeof authConfig.custom !== 'object' || Object.keys(authConfig.custom).length === 0) {
                return { valid: false, error: 'At least one custom header is required' };
            }
            break;

        case 'hmac':
            if (!authConfig.hmac.secret) {
                return { valid: false, error: 'HMAC secret is required' };
            }
            break;

        case 'none':
        default:
            // No validation needed
            break;
    }

    return { valid: true };
}

/**
 * Save auth configuration to localStorage (with encryption warning)
 * Note: localStorage is not encrypted. For production, consider server-side storage.
 * @param {object} authConfig - Authentication configuration
 */
function saveAuthConfig(authConfig) {
    try {
        // Warning: localStorage is not encrypted
        localStorage.setItem('authConfig', JSON.stringify(authConfig));
    } catch (error) {
        console.error('Failed to save auth config:', error);
    }
}

/**
 * Load auth configuration from localStorage
 * @returns {object|null} - Auth configuration or null
 */
function loadAuthConfig() {
    try {
        const saved = localStorage.getItem('authConfig');
        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        console.error('Failed to load auth config:', error);
        return null;
    }
}

/**
 * Clear auth configuration from localStorage
 */
function clearAuthConfig() {
    try {
        localStorage.removeItem('authConfig');
    } catch (error) {
        console.error('Failed to clear auth config:', error);
    }
}
