/**
 * Interface that all recommendation type handlers must implement
 * 
 * This allows us to define different behaviors for different recommendation types
 * (e.g., organic vs sponsored have different link targets and branding display)
 */
export interface RecommendationHandler {
  /**
   * Returns the link target attribute for the recommendation link
   * @returns '_self' to open in same tab, or '_blank' to open in new tab
   */
  getLinkTarget(): string;

  /**
   * Whether to show the branding (advertiser name) for this recommendation type
   * @returns true if branding should be displayed, false otherwise
   */
  shouldShowBranding(): boolean;
}

