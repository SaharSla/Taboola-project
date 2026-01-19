import { RecommendationHandler } from './handler';

/**
 * Handler for sponsored recommendations
 * 
 * Sponsored recommendations:
 * - Open in a new tab (target="_blank")
 * - Show branding (advertiser name)
 */
export class SponsoredHandler implements RecommendationHandler {
  getLinkTarget(): string {
    return '_blank';
  }

  shouldShowBranding(): boolean {
    return true;
  }
}

