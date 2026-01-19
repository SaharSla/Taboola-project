import { describe, it, expect } from 'vitest';
import { mapApiToItems } from './transform';
import { ApiResponse } from './types';

describe('mapApiToItems - API Response Transformation', () => {
  it('should handle empty, null, or missing list in API response', () => {
    // Empty array
    expect(mapApiToItems({ list: [] })).toEqual([]);
    
    // Missing list property
    expect(mapApiToItems({} as ApiResponse)).toEqual([]);
    
    // Null list
    expect(mapApiToItems({ list: null as any })).toEqual([]);
    
    // Undefined list
    expect(mapApiToItems({ list: undefined as any })).toEqual([]);
  });

  it('should filter out null and undefined items from recommendations array', () => {
    const response: ApiResponse = {
      list: [
        {
          type: 'video',
          name: 'Valid Item',
          url: 'http://example.com',
          origin: 'sponsored'
        },
        null as any,
        undefined as any,
        {
          type: 'video',
          name: 'Another Valid Item',
          url: 'http://example.com/2',
          origin: 'sponsored'
        }
      ]
    };

    const result = mapApiToItems(response);
    
    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Valid Item');
    expect(result[1].title).toBe('Another Valid Item');
  });

  it('should handle missing optional fields (thumbnail, name, branding, url)', () => {
    const response: ApiResponse = {
      list: [
        {
          type: 'video',
          // Missing name
          url: 'http://example.com',
          origin: 'sponsored'
          // Missing thumbnail, branding
        },
        {
          type: 'video',
          name: 'Has Name',
          // Missing url
          origin: 'sponsored',
          thumbnail: [] // Empty thumbnail array
        }
      ]
    };

    const result = mapApiToItems(response);
    
    expect(result).toHaveLength(2);
    // First item: missing fields should default to empty strings
    expect(result[0].title).toBe('');
    expect(result[0].description).toBe('');
    expect(result[0].imageUrl).toBe('');
    expect(result[0].branding).toBe('');
    expect(result[0].clickUrl).toBe('http://example.com');
    
    // Second item: empty thumbnail array should result in empty imageUrl
    expect(result[1].title).toBe('Has Name');
    expect(result[1].description).toBe('');
    expect(result[1].imageUrl).toBe('');
    expect(result[1].clickUrl).toBe('');
  });

  it('should extract image URL from thumbnail array correctly', () => {
    const response: ApiResponse = {
      list: [
        {
          type: 'video',
          name: 'Item with Image',
          url: 'http://example.com',
          origin: 'sponsored',
          thumbnail: [{ url: 'http://images.example.com/image.jpg' }]
        }
      ]
    };

    const result = mapApiToItems(response);
    
    expect(result[0].imageUrl).toBe('http://images.example.com/image.jpg');
  });
});

