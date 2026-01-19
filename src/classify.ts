import { RecommendationItem, RecommendationType } from './types';

/**
 * Mapping table: Maps origin values from the API to recommendation types
 * 
 * This is a data-driven approach - to add a new type, just add a mapping entry here.
 * We'll populate this with actual origin values once we see the API response.
 */
const ORIGIN_TYPE_MAP: Record<string, RecommendationType> = {
    'sponsored': 'sponsored',
  };

/**
 * Classifies a recommendation item into its type based on the origin field
 * 
 * Uses a simple lookup table mapping origin values to types.
 * Returns 'unknown' if the origin is not recognized.
 * 
 * @param item - The recommendation item to classify
 * @returns The recommendation type ('organic', 'sponsored', or 'unknown')
 */
export function classifyRecommendationType(item: RecommendationItem): RecommendationType {
  const mappedType = ORIGIN_TYPE_MAP[item.origin];
  
  // If origin is not in mapping, return 'unknown' (explicit handling)
  if (!mappedType) {
    return 'unknown';
  }
  
  return mappedType;
}

