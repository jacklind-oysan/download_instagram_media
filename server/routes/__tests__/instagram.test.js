import { jest } from '@jest/globals';
import request from 'supertest';
import app from '../../index.js';

describe('POST /api/instagram', () => {
  test('returns 400 for missing URL', async () => {
    const response = await request(app)
      .post('/api/instagram')
      .send({});
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('URL is required');
  });

  test('returns 400 for invalid URL', async () => {
    const response = await request(app)
      .post('/api/instagram')
      .send({ url: 'not-a-url' });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid Instagram URL');
  });
});