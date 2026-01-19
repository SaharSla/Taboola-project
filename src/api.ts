import { ApiResponse } from './types';

// API Configuration
const PUBLISHER_ID = 'taboola-templates';
const APP_TYPE = 'desktop';
const API_KEY = 'f9040ab1b9c802857aa783c469d0e0ff7e7366e4';
const SOURCE_ID = 'demo-source-123';
const SOURCE_URL = 'http://www.site.com/videos/demo.html';

// Build the API URL (using proxy)
export function buildApiUrl(): string {
  const basePath = `/api/1.0/json/${PUBLISHER_ID}/recommendations.get`;
  const params = new URLSearchParams({
    'app.type': APP_TYPE,
    'app.apikey': API_KEY,
    'count': '4',
    'source.type': 'video',
    'source.id': SOURCE_ID,
    'source.url': SOURCE_URL
  });
  return `${basePath}?${params.toString()}`;
}

// Fetch recommendations from the API
export async function fetchRecommendations(): Promise<ApiResponse> {
  const apiUrl = buildApiUrl();
  
  const response = await fetch(apiUrl);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const jsonData = await response.json();
  
  return jsonData as ApiResponse;
}

