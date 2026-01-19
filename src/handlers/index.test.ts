import { describe, it, expect } from 'vitest';
import { getHandler } from './index';
import { RecommendationType } from '../types';

describe('getHandler - Handler Registry', () => {
  it('should retrieve handler for known recommendation types', () => {
    const handler = getHandler('sponsored');
    
    expect(handler).not.toBeNull();
    expect(handler?.getLinkTarget()).toBe('_blank');
    expect(handler?.shouldShowBranding()).toBe(true);
  });

  it('should return null for unknown recommendation types', () => {
    const handler = getHandler('unknown' as RecommendationType);
    
    expect(handler).toBeNull();
  });
});

