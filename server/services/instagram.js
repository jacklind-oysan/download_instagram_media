export function parseInstagramUrl(url) {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  if (!match) throw new Error('Invalid Instagram URL');
  return match[1];
}

export async function fetchInstagramMedia(shortcode, page) {
  const content = await page.content();
  const match = content.match(/"video_url":"([^"]+)"/);
  if (match) {
    const thumbMatch = content.match(/"display_resources":\[{"src":"([^"]+)"/);
    return {
      type: 'video',
      mediaUrl: match[1].replace(/\\u0026/g, '&'),
      thumbnail: thumbMatch ? thumbMatch[1].replace(/\\u0026/g, '&') : null
    };
  }
  const imgMatches = [...content.matchAll(/"src":"([^"]+)"/g)];
  const mediaUrls = imgMatches.map(m => m[1].replace(/\\u0026/g, '&'));
  return {
    type: 'image',
    mediaUrls
  };
}