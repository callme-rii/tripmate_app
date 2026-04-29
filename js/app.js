/**
 * Main Application Initialization
 */

console.log('🚀 TripMate App Initializing (NO AUTHENTICATION MODE)...');

document.addEventListener('DOMContentLoaded', () => {
  console.log('📄 DOM Content Loaded');
  
  const appContainer = document.getElementById('app-container');

  if (!appContainer) {
    console.error('❌ App container not found!');
    return;
  }

  console.log('✓ App container found');
  console.log('⚠️  NO AUTHENTICATION - Creating default user');

  // Create a default user for non-authenticated mode
  const defaultUser = new User(
    'user_default_' + Date.now(),
    'Demo User',
    'demo@tripmate.app',
    'demo123',
    null,
    { theme: 'light', notifications: true, currency: 'USD' }
  );
  
  appState.setCurrentUser(defaultUser);
  console.log(`✓ Default user created: ${defaultUser.name}`);
  
  // Skip login, go straight to home
  router.navigate('home');

  // Subscribe to state changes
  appState.subscribe((state) => {
    console.log('📊 State changed:', state);
  });

  console.log('✅ TripMate App Ready!');
});

// Handle unload - save state
window.addEventListener('beforeunload', () => {
  appState.saveToLocalStorage();
  console.log('💾 State saved to localStorage');
});

// Global error handler
window.addEventListener('error', (event) => {
  console.error('❌ Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('❌ Unhandled promise rejection:', event.reason);
});
