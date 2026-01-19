import { RecommendationType } from '../types';
import { RecommendationHandler } from './handler';
import { SponsoredHandler } from './sponsored.handler';

/**
 * Registry mapping recommendation types to their handlers
 * 
 * This central registry allows easy lookup of handlers for different types.
 * To add a new type: create a handler class and add it to this map.
 */
const handlers: Partial<Record<RecommendationType, RecommendationHandler>> = {
  'sponsored': new SponsoredHandler(),
};

/**
 * Gets the handler for a given recommendation type
 * 
 * @param type - The recommendation type
 * @returns The handler for that type, or null if no handler exists
 */
export function getHandler(type: RecommendationType): RecommendationHandler | null {
  return handlers[type] || null;
}

