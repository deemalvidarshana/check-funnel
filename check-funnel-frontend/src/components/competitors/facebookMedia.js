export const isFacebookCdnImage = (url) => {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return hostname === 'fbcdn.net' || hostname.endsWith('.fbcdn.net');
  } catch {
    return false;
  }
};

export const getStoredFacebookImage = (media) => {
  const items = Array.isArray(media) ? media : media ? [media] : [];

  for (const item of items) {
    const candidates = [
      item?.image?.uri,
      item?.image?.url,
      item?.thumbnailUrl,
      item?.thumbnail_url,
      item?.url,
    ];
    const image = candidates.find(isFacebookCdnImage);
    if (image) return image;
  }

  return '';
};
