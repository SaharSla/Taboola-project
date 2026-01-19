import { ApiResponse, RecommendationItem } from './types';

export function mapApiToItems(apiResponse: ApiResponse): RecommendationItem[] {
  // Check if list exists and is an array
  if (!apiResponse.list || !Array.isArray(apiResponse.list)) {
    return [];
  }

  // Filter out null/undefined items to prevent crashes during transformation
  const validItems = apiResponse.list.filter(item => item != null);

  // Convert each API item to our clean model
  return validItems.map((item) => {
    // Get image URL from thumbnail array (safely)
    let imageUrl = '';
    
    if (item.thumbnail && Array.isArray(item.thumbnail) && item.thumbnail.length > 0) {
      const firstThumbnail = item.thumbnail[0];
      // Check if thumbnail is an object with url property
      if (firstThumbnail && typeof firstThumbnail === 'object' && 'url' in firstThumbnail) {
        imageUrl = firstThumbnail.url || '';
      }
    }

    // Return the clean model
    return {
      title: item.name || '',
      description: item.description || '',
      imageUrl: imageUrl,
      branding: item.branding || '',
      clickUrl: item.url || '',
      origin: item.origin || '',
      type: item.type || ''
    };
  });
}

