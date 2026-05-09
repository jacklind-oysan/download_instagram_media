export function parseInstagramUrl(url) {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  if (!match) throw new Error('Invalid Instagram URL');
  return match[1];
}