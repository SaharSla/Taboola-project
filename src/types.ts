// Raw API response structure (only fields we need)
export interface ApiResponse {
  list: ApiListItem[];
}

export interface ApiListItem {
  type: string;
  name: string;
  description?: string;
  thumbnail?: Array<{ url: string }>;
  branding?: string;
  url: string;
  origin: string;
}

// Clean internal model for our UI
export interface RecommendationItem {
  title: string;
  description: string;
  imageUrl: string;
  branding: string;
  clickUrl: string;
  origin: string;
  type: string;
}

// Recommendation type classification
// This represents the different types of recommendations our widget can handle
export type RecommendationType = 'sponsored' | 'unknown';
