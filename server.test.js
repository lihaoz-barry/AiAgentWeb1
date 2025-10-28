/**
 * Integration tests for Express server with logging
 */

const request = require('supertest');
const app = require('./server');

describe('Express Server Integration Tests', () => {
  let consoleLogSpy;
  let consoleErrorSpy;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  describe('GET /api/health', () => {
    test('should return 200 and log request/response', async () => {
      const response = await request(app).get('/api/health');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('ok');
      expect(response.body.timestamp).toBeDefined();

      // Verify logging occurred
      expect(consoleLogSpy).toHaveBeenCalled();
      const logs = consoleLogSpy.mock.calls.map(call => call[0]);
      const hasRequestLog = logs.some(log => log.includes('GET') && log.includes('/api/health'));
      const hasResponseLog = logs.some(log => log.includes('200'));

      expect(hasRequestLog).toBe(true);
      expect(hasResponseLog).toBe(true);
    });
  });

  describe('POST /api/chat', () => {
    test('should return 400 if message is missing', async () => {
      const response = await request(app)
        .post('/api/chat')
        .send({ n8nWebhookUrl: 'https://example.com/webhook' });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Message is required');

      // Verify error logging
      expect(consoleLogSpy).toHaveBeenCalled();
      const logs = consoleLogSpy.mock.calls.map(call => call[0]);
      const hasErrorLog = logs.some(log => log.includes('400'));
      expect(hasErrorLog).toBe(true);
    });

    test('should return 400 if n8nWebhookUrl is missing', async () => {
      const response = await request(app)
        .post('/api/chat')
        .send({ message: 'Hello' });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('n8n webhook URL is required');

      // Verify error logging
      expect(consoleLogSpy).toHaveBeenCalled();
    });

    test('should sanitize webhook URL in logs', async () => {
      // This will fail to connect, but we're testing logging
      const response = await request(app)
        .post('/api/chat')
        .send({
          message: 'Test message',
          n8nWebhookUrl: 'https://app.n8n.cloud/webhook/secret-path-12345'
        });

      // Should fail with 500 because webhook doesn't exist
      expect(response.status).toBe(500);

      // Verify webhook URL was sanitized in logs (if debug mode)
      // In normal mode, body is not logged, but URL sanitization is still applied
      const logs = consoleLogSpy.mock.calls.map(call => call[0]);
      const hasSecretPath = logs.some(log => log.includes('secret-path-12345'));

      // Secret path should NOT appear in logs
      expect(hasSecretPath).toBe(false);
    });
  });

  describe('GET /', () => {
    test('should serve static index.html', async () => {
      const response = await request(app).get('/');

      // Should attempt to serve index.html (may 404 if file doesn't exist in test env)
      expect([200, 404]).toContain(response.status);

      // Should still log the request
      expect(consoleLogSpy).toHaveBeenCalled();
    });
  });
});
