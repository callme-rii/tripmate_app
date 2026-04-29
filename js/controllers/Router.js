/**
 * Router Controller
 * Handles navigation between different views
 */
class Router {
  constructor() {
    this.currentPage = 'home';
    this.pageElement = null;
    this.routes = {
      'login': { template: 'login', controller: null },
      'register': { template: 'register', controller: null },
      'home': { template: 'home-dashboard', controller: null },
      'trip-detail': { template: 'trip-detail', controller: null },
      'trip-setup': { template: 'trip-setup', controller: null },
      'itinerary': { template: 'itinerary-timeline', controller: null },
      'activities': { template: 'explore-activities', controller: null },
      'activity-detail': { template: 'activity-detail', controller: null },
      'saved-places': { template: 'saved-places', controller: null },
      'profile': { template: 'profile', controller: null }
    };
  }

  navigate(page, params = {}) {
    const route = this.routes[page];
    
    if (!route) {
      console.error(`Route ${page} not found`);
      return;
    }

    this.currentPage = page;
    this.loadView(route.template, params);
    window.history.pushState({ page, params }, '', `#${page}`);
  }

  async loadView(templateName, params = {}) {
    try {
      this.pageElement = document.getElementById('app-container');
      
      if (!this.pageElement) {
        console.error('App container not found');
        return;
      }

      // Show loading state
      this.pageElement.innerHTML = '<div class="flex items-center justify-center h-screen"><p>Loading...</p></div>';

      // Construct the path - handle both absolute and relative paths
      let viewPath = `views/${templateName}.html`;
      
      // If we're in a subdirectory, adjust the path
      const currentPath = window.location.pathname;
      if (currentPath.includes('/tripmate_app/')) {
        // We're being served from a subdirectory
        viewPath = `./views/${templateName}.html`;
      }

      console.log(`Loading view: ${viewPath}`);
      const response = await fetch(viewPath);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to load ${templateName}`);
      }
      
      const html = await response.text();
      this.pageElement.innerHTML = html;
      this.attachEventListeners();
      console.log(`✓ View loaded: ${templateName}`);
      
    } catch (error) {
      console.error('Error loading view:', error);
      this.pageElement.innerHTML = `
        <div class="p-6 text-center">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Page Load Error</h2>
          <p class="text-gray-600 mb-4">${error.message}</p>
          <p class="text-gray-500 text-sm mb-4">Trying to load: views/${templateName}.html</p>
          <button onclick="location.reload()" class="bg-blue-600 text-white px-4 py-2 rounded">
            Reload Page
          </button>
        </div>
      `;
    }
  }

  attachEventListeners() {
    // This will be overridden by specific view controllers
  }

  handlePopState() {
    const hash = window.location.hash.slice(1) || 'login';
    this.navigate(hash);
  }
}

// Singleton instance
const router = new Router();

// Handle browser back/forward buttons
window.addEventListener('popstate', () => router.handlePopState());

// Handle hash navigation
window.addEventListener('hashchange', () => router.handlePopState());
