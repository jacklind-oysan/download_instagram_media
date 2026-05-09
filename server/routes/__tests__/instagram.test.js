import { jest, describe, test, expect } from '@jest/globals';
import request from 'supertest';

const mockPage = {
  content: jest.fn()
};

const mockPlaywright = {
  createBrowser: jest.fn().mockResolvedValue({}),
  fetchPage: jest.fn().mockResolvedValue(mockPage),
  closeBrowser: jest.fn().mockResolvedValue()
};

await jest.unstable_mockModule('../../services/playwright.js', () => mockPlaywright);

const app = (await import('../../index.js')).default;
const { fetchInstagramMedia } = await import('../../services/instagram.js');

describe('POST /api/instagram', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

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

  test('full route returns media data on valid request', async () => {
    mockPage.content.mockResolvedValue('{"video_url":"http://example.com/video.mp4","display_resources":[{"src":"http://example.com/thumb.jpg"}]}');

    const response = await request(app)
      .post('/api/instagram')
      .send({ url: 'https://www.instagram.com/reel/ABC123/' });
    
    expect(response.status).toBe(200);
    expect(response.body.type).toBe('video');
  });
});