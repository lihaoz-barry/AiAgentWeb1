/**
 * Logging utility for AiAgentWeb1
 * Provides consistent logging across Express and serverless functions
 * with security sanitization for sensitive data
 */

// Configuration from environment variables
const LOG_LEVEL = process.env.LOG_LEVEL || 'info'; // 'debug', 'info', 'warn', 'error'
const LOG_FORMAT = process.env.LOG_FORMAT || 'text'; // 'json' or 'text'

/**
 * Sanitize webhook URL to hide sensitive path information
 * @param {string} url - Full webhook URL
 * @returns {string} - Sanitized URL showing only origin
 */
function sanitizeWebhookUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return `${parsed.origin}/***`;
  } catch {
    return '***';
  }
}

/**
 * Sanitize request body to remove sensitive information
 * @param {object} body - Request body object
 * @returns {object} - Sanitized body
 */
function sanitizeBody(body) {
  if (!body || typeof body !== 'object') return body;

  const sanitized = { ...body };

  // Sanitize webhook URL if present
  if (sanitized.n8nWebhookUrl) {
    sanitized.n8nWebhookUrl = sanitizeWebhookUrl(sanitized.n8nWebhookUrl);
  }

  // Truncate long messages (optional - keep first 100 chars)
  if (sanitized.message && sanitized.message.length > 100) {
    sanitized.message = sanitized.message.substring(0, 100) + '...';
  }

  return sanitized;
}

/**
 * Format log entry based on LOG_FORMAT setting
 * @param {object} logData - Log data object
 * @returns {string} - Formatted log string
 */
function formatLog(logData) {
  const {
    timestamp,
    method,
    path,
    status,
    duration,
    ip,
    error,
    body
  } = logData;

  if (LOG_FORMAT === 'json') {
    const jsonLog = {
      timestamp,
      method,
      path,
      status,
      duration,
      ...(ip && { ip }),
      ...(body && { body: sanitizeBody(body) }),
      ...(error && { error })
    };
    return JSON.stringify(jsonLog);
  }

  // Text format (default)
  let logMessage = `[${timestamp}] ${method} ${path}`;

  if (status) {
    logMessage += ` - ${status}`;
  }

  if (duration !== undefined) {
    logMessage += ` (${duration}ms)`;
  }

  if (error) {
    logMessage += ` - ERROR: ${error}`;
  }

  return logMessage;
}

/**
 * Log request start
 * @param {object} req - Express/Vercel request object
 * @returns {number} - Start timestamp for duration calculation
 */
function logRequest(req) {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.path || req.url;
  const ip = req.headers['x-forwarded-for'] || req.connection?.remoteAddress || req.socket?.remoteAddress;

  const logData = {
    timestamp,
    method,
    path,
    ip
  };

  if (LOG_LEVEL === 'debug' && req.body) {
    logData.body = req.body;
  }

  console.log(formatLog(logData));

  return startTime;
}

/**
 * Log response completion
 * @param {object} req - Express/Vercel request object
 * @param {number} status - HTTP status code
 * @param {number} startTime - Request start timestamp
 * @param {object} options - Additional logging options
 */
function logResponse(req, status, startTime, options = {}) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.path || req.url;
  const duration = Date.now() - startTime;
  const ip = req.headers['x-forwarded-for'] || req.connection?.remoteAddress || req.socket?.remoteAddress;

  const logData = {
    timestamp,
    method,
    path,
    status,
    duration,
    ip,
    ...options
  };

  console.log(formatLog(logData));
}

/**
 * Log error
 * @param {object} req - Express/Vercel request object
 * @param {Error} error - Error object
 * @param {number} startTime - Request start timestamp
 */
function logError(req, error, startTime) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.path || req.url;
  const duration = Date.now() - startTime;
  const ip = req.headers['x-forwarded-for'] || req.connection?.remoteAddress || req.socket?.remoteAddress;

  const logData = {
    timestamp,
    method,
    path,
    status: 500,
    duration,
    ip,
    error: error.message
  };

  console.error(formatLog(logData));

  // Also log stack trace in debug mode
  if (LOG_LEVEL === 'debug') {
    console.error(error.stack);
  }
}

/**
 * Express middleware for request/response logging
 * @returns {Function} - Express middleware function
 */
function requestLoggingMiddleware() {
  return (req, res, next) => {
    const startTime = logRequest(req);

    // Capture original end function
    const originalEnd = res.end;

    res.end = function(...args) {
      logResponse(req, res.statusCode, startTime);
      originalEnd.apply(res, args);
    };

    next();
  };
}

module.exports = {
  sanitizeWebhookUrl,
  sanitizeBody,
  formatLog,
  logRequest,
  logResponse,
  logError,
  requestLoggingMiddleware
};
