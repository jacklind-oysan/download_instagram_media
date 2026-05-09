import { describe, it, expect } from 'vitest';
import { validateUrl, parseResponse } from '../api.js';

describe('API Service', () => {
  it('validateUrl returns true for valid reel URL', () => {
    const url = 'https://www.instagram.com/reel/DXfH4rAkor_/';
    expect(validateUrl(url)).toBe(true);
  });

  it('validateUrl returns false for invalid URL', () => {
    expect(validateUrl('not-a-url')).toBe(false);
    expect(validateUrl('')).toBe(false);
  });

  it('parseResponse extracts video type correctly', () => {
    const response = {
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4',
      thumbnail: 'https://example.com/thumb.jpg',
      caption: 'Test caption'
    };
    const parsed = parseResponse(response);
    expect(parsed.type).toBe('video');
    expect(parsed.mediaUrl).toBe('https://example.com/video.mp4');
  });

  it('parseResponse extracts image type correctly', () => {
    const response = {
      type: 'image',
      mediaUrls: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg'],
      caption: 'Test caption'
    };
    const parsed = parseResponse(response);
    expect(parsed.type).toBe('image');
    expect(parsed.mediaUrls).toHaveLength(2);
  });

  it('parseResponse throws on error response', () => {
    expect(() => parseResponse({ error: 'Invalid URL' })).toThrow('Invalid URL');
  });
});
