import { RecommendationItem } from './types';
import { classifyRecommendationType } from './classify';
import { getHandler } from './handlers';

export function renderRecommendationItem(item: RecommendationItem): string {
  // Escape HTML to prevent XSS
  const escapeHtml = (text: string): string => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };

  // Classify the item to determine its type
  const recommendationType = classifyRecommendationType(item);
  
  // Get the handler for this type
  const handler = getHandler(recommendationType);

  const imageUrl = item.imageUrl || '';

  const title = escapeHtml(item.title);
  const description = escapeHtml(item.description);
  const branding = escapeHtml(item.branding);
  const clickUrl = escapeHtml(item.clickUrl);

  // Get link target from handler (default to '_blank' if no handler)
  const linkTarget = handler ? handler.getLinkTarget() : '_blank';
  
  // Determine if we should show branding based on handler
  const showBranding = handler ? handler.shouldShowBranding() : false;

  // Show AD label for sponsored items - positioned over the image
  const adLabelHtml = recommendationType === 'sponsored'
    ? '<span class="ad-label">AD</span>'
    : '';

  // Use image URL or show placeholder
  // Add onerror handler to show placeholder if image fails to load
  const imageContainerHtml = imageUrl 
    ? `<div class="recommendation-image-container">
         ${adLabelHtml}
         <img src="${imageUrl}" alt="${title}" class="recommendation-image" onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';" />
         <div class="recommendation-image-placeholder" style="display: none;">
           <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
             <path d="M21 12c0 1.66-1 3-2 3H5c-1 0-2-1.34-2-3s1-3 2-3h14c1 0 2 1.34 2 3z"></path>
             <path d="M3 5h18"></path>
             <path d="M21 19H3"></path>
             <circle cx="9" cy="12" r="1"></circle>
             <circle cx="15" cy="12" r="1"></circle>
           </svg>
         </div>
       </div>`
    : `<div class="recommendation-image-container">
         ${adLabelHtml}
         <div class="recommendation-image-placeholder">
           <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
             <path d="M21 12c0 1.66-1 3-2 3H5c-1 0-2-1.34-2-3s1-3 2-3h14c1 0 2 1.34 2 3z"></path>
             <path d="M3 5h18"></path>
             <path d="M21 19H3"></path>
             <circle cx="9" cy="12" r="1"></circle>
             <circle cx="15" cy="12" r="1"></circle>
           </svg>
         </div>
       </div>`;
  
  // Description HTML
  const descriptionHtml = description
    ? `<p class="recommendation-description">${description}</p>`
    : '';

  // Conditionally render branding based on handler
  const brandingHtml = showBranding && branding
    ? `<p class="recommendation-branding">
         <span class="branding-icon">🔗</span>
         ${branding}
       </p>`
    : '';

  return `
    <div class="recommendation-item">
      <a href="${clickUrl}" target="${linkTarget}" class="recommendation-link" rel="noopener noreferrer">
        ${imageContainerHtml}
        <div class="recommendation-content">
          <h3 class="recommendation-title">${title}</h3>
          ${descriptionHtml}
          ${brandingHtml}
        </div>
      </a>
    </div>
  `;
}

export function renderAllRecommendations(items: RecommendationItem[]): string {
  if (items.length === 0) {
    return '<p>No recommendations available.</p>';
  }

  const itemsHtml = items.map(item => renderRecommendationItem(item)).join('');
  
  return `
    <div class="recommendations-container">
      <div class="recommendations-header">
        <h2>You May Also Like</h2>
        <span class="powered-by">Powered by Taboola</span>
      </div>
      <div class="recommendations-grid">
        ${itemsHtml}
      </div>
    </div>
  `;
}

export function renderError(error: Error | unknown): string {
  const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
  return `
    <h2>Error:</h2>
    <p style="color: red;">${errorMessage}</p>
  `;
}

