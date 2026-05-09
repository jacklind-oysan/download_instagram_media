import { jest } from '@jest/globals';
import { parseInstagramUrl } from '../instagram.js';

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
});