import { fetchRecommendations } from './api';
import { mapApiToItems } from './transform';
import { renderAllRecommendations, renderError } from './render';
import './styles.css';

// Main application logic
async function init(): Promise<void> {
  const appDiv: HTMLElement | null = document.getElementById('app');
  
  if (!appDiv) {
    console.error('App div not found');
    return;
  }

  // Show loading message
  appDiv.textContent = 'Loading...';

  try {
    // Fetch data from API
    const apiResponse = await fetchRecommendations();
    
    // Transform API response to clean model
    const cleanedItems = mapApiToItems(apiResponse);
    
    // Render the recommendations
    appDiv.innerHTML = renderAllRecommendations(cleanedItems);
    
  } catch (error) {
    appDiv.innerHTML = renderError(error);
    console.error('Error fetching API data:', error);
  }
}

// Run the application when the page loads
init();
