import { jest } from '@jest/globals';
import { parseInstagramUrl, fetchInstagramMedia } from '../instagram.js';

describe('Instagram Service', () => {
  test('parseInstagramUrl extracts shortcode from reel URL', () => {
    const url = 'https://www.instagram.com/reel/DXfH4rAkor_/?igsh=MWIyd2Z2NnhibzE4YQ==';
    const shortcode = parseInstagramUrl(url);
    expect(shortcode).toBe('DXfH4rAkor_');
  });

  test('parseInstagramUrl extracts shortcode from post URL', () => {
    const url = 'https://www.instagram.com/p/ABC123/';
    const shortcode = parseInstagramUrl(url);
    expect(shortcode).toBe('ABC123');
  });

  test('parseInstagramUrl throws on invalid URL', () => {
    expect(() => parseInstagramUrl('not-a-url')).toThrow('Invalid Instagram URL');
  });

  test('fetchInstagramMedia returns video data for reel', async () => {
    const mockPage = {
      content: () => Promise.resolve('<html><script>window._sharedData = {"entry_data":{"PostPage":{"graphql":{"shortcode_media":{"video_url":"https://cdn.example.com/video.mp4","display_resources":[{"src":"https://cdn.example.com/thumb.jpg"}]}}}}}}</script></html>')
    };
    const result = await fetchInstagramMedia('DXfH4rAkor_', mockPage);
    expect(result.type).toBe('video');
    expect(result.mediaUrl).toBe('https://cdn.example.com/video.mp4');
  });

  test('fetchInstagramMedia returns image data for post', async () => {
    const mockPage = {
      content: () => Promise.resolve('<html><script>window._sharedData = {"entry_data":{"PostPage":{"graphql":{"shortcode_media":{"display_resources":[{"src":"https://cdn.example.com/img1.jpg"},{"src":"https://cdn.example.com/img2.jpg"}]}}}}}}</script></html>')
    };
    const result = await fetchInstagramMedia('ABC123', mockPage);
    expect(result.type).toBe('image');
    expect(result.mediaUrls).toHaveLength(2);
  });
});