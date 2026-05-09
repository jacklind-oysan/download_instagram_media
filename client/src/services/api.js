export function validateUrl(url) {
  if (!url) return false;
  return /instagram\.com\/(?:reel|p)\/[A-Za-z0-9_-]+/.test(url);
}

export function parseResponse(data) {
  if (data.error) throw new Error(data.error);
  if (data.type === 'video') {
    return {
      type: 'video',
      mediaUrl: data.mediaUrl,
      thumbnail: data.thumbnail,
      caption: data.caption
    };
  }
  return {
    type: 'image',
    mediaUrls: data.mediaUrls,
    caption: data.caption
  };
}
