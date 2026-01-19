import { describe, it, expect } from 'vitest';
import { classifyRecommendationType } from './classify';
import { RecommendationItem } from './types';

describe('classifyRecommendationType - Origin Classification', () => {
  it('should classify known origin values correctly', () => {
    const item: RecommendationItem = {
      title: 'Test',
      description: '',
      imageUrl: '',
      branding: '',
      clickUrl: 'http://example.com',
      origin: 'sponsored',
      type: 'video'
    };

    expect(classifyRecommendationType(item)).toBe('sponsored');
  });

  it('should return unknown for unknown origin values', () => {
    const item: RecommendationItem = {
      title: 'Test',
      description: '',
      imageUrl: '',
      branding: '',
      clickUrl: 'http://example.com',
      origin: 'some-unknown-origin',
      type: 'video'
    };

    expect(classifyRecommendationType(item)).toBe('unknown');
  });

  it('should return unknown for empty origin values', () => {
    const item: RecommendationItem = {
      title: 'Test',
      description: '',
      imageUrl: '',
      branding: '',
      clickUrl: 'http://example.com',
      origin: '',
      type: 'video'
    };

    expect(classifyRecommendationType(item)).toBe('unknown');
  });
});

