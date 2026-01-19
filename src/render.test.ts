import { describe, it, expect } from 'vitest';
import { renderRecommendationItem, renderAllRecommendations, renderError } from './render';
import { RecommendationItem } from './types';

describe('renderRecommendationItem - Individual Item Rendering', () => {
  it('should render placeholder when image URL is missing', () => {
    const item: RecommendationItem = {
      title: 'Test Item',
      description: '',
      imageUrl: '',
      branding: 'Test Brand',
      clickUrl: 'http://example.com',
      origin: 'sponsored',
      type: 'video'
    };

    const html = renderRecommendationItem(item);
    
    expect(html).toContain('recommendation-image-placeholder');
    expect(html).not.toContain('<img');
  });

  it('should include onerror handler for image loading errors', () => {
    const item: RecommendationItem = {
      title: 'Test Item',
      description: '',
      imageUrl: 'http://images.example.com/image.jpg',
      branding: 'Test Brand',
      clickUrl: 'http://example.com',
      origin: 'sponsored',
      type: 'video'
    };

    const html = renderRecommendationItem(item);
    
    // Should have img tag with onerror handler
    expect(html).toContain('<img');
    expect(html).toContain('onerror');
    expect(html).toContain('recommendation-image-placeholder');
    // Placeholder should be hidden by default when image exists
    expect(html).toContain('style="display: none;"');
  });

  it('should handle unknown origin during rendering (falls back to default behavior)', () => {
    const item: RecommendationItem = {
      title: 'Unknown Origin Item',
      description: '',
      imageUrl: '',
      branding: '',
      clickUrl: 'http://example.com',
      origin: 'unknown-origin', // Not in mapping
      type: 'video'
    };

    const html = renderRecommendationItem(item);
    
    // Unknown origin should default to _blank target (no handler)
    expect(html).toContain('target="_blank"');
    // Should not show branding for unknown types
    expect(html).not.toContain('recommendation-branding');
  });

  it('should render sponsored items with branding and new tab target', () => {
    const item: RecommendationItem = {
      title: 'Sponsored Item',
      description: '',
      imageUrl: 'http://images.example.com/image.jpg',
      branding: 'Advertiser Name',
      clickUrl: 'http://example.com',
      origin: 'sponsored',
      type: 'video'
    };

    const html = renderRecommendationItem(item);
    
    expect(html).toContain('target="_blank"');
    expect(html).toContain('recommendation-branding');
    expect(html).toContain('Advertiser Name');
  });
});

describe('renderAllRecommendations - Container Rendering', () => {
  it('should render empty state message when recommendations array is empty', () => {
    const html = renderAllRecommendations([]);
    
    expect(html).toContain('No recommendations available');
    expect(html).not.toContain('recommendations-grid');
  });

  it('should render recommendations grid when items exist', () => {
    const items: RecommendationItem[] = [
      {
        title: 'Item 1',
        description: '',
        imageUrl: '',
        branding: '',
        clickUrl: 'http://example.com/1',
        origin: 'sponsored',
        type: 'video'
      }
    ];

    const html = renderAllRecommendations(items);
    
    expect(html).toContain('recommendations-container');
    expect(html).toContain('recommendations-grid');
    expect(html).toContain('You May Also Like');
    expect(html).toContain('Item 1');
  });
});

describe('renderError - Error Rendering', () => {
  it('should render Error objects correctly', () => {
    const error = new Error('Network error occurred');
    const html = renderError(error);
    
    expect(html).toContain('Error:');
    expect(html).toContain('Network error occurred');
  });

  it('should handle unknown error types gracefully', () => {
    const unknownError = { someProperty: 'someValue' };
    const html = renderError(unknownError);
    
    expect(html).toContain('Error:');
    expect(html).toContain('Unknown error occurred');
  });
});

