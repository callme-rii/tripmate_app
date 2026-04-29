/**
 * Utility Functions
 */

/**
 * Format date to readable string
 */
function formatDate(date, format = 'MMM DD, YYYY') {
  const d = new Date(date);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const year = d.getFullYear();
  const month = months[d.getMonth()];
  const day = String(d.getDate()).padStart(2, '0');
  
  return `${month} ${day}, ${year}`;
}

/**
 * Format time in HH:MM format
 */
function formatTime(timeString) {
  if (!timeString) return '';
  return timeString;
}

/**
 * Format currency
 */
function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

/**
 * Calculate days between two dates
 */
function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const timeDiff = Math.abs(d2 - d1);
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

/**
 * Generate unique ID
 */
function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Validate email
 */
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Validate password
 */
function validatePassword(password) {
  return password.length >= 6;
}

/**
 * Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Show notification/toast
 */
function showNotification(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `fixed bottom-4 right-4 px-4 py-3 rounded-lg text-white z-50 ${
    type === 'success' ? 'bg-green-500' :
    type === 'error' ? 'bg-red-500' :
    type === 'warning' ? 'bg-yellow-500' :
    'bg-blue-500'
  }`;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, duration);
}

/**
 * Get icon for activity category
 */
function getActivityIcon(category) {
  const icons = {
    'sight-seeing': 'place',
    'dining': 'restaurant',
    'accommodation': 'hotel',
    'transport': 'directions_car',
    'adventure': 'hiking',
    'shopping': 'shopping_bag',
    'entertainment': 'theaters',
    'beach': 'beach_access',
    'other': 'event'
  };
  return icons[category] || 'event';
}

/**
 * Get color for priority
 */
function getPriorityColor(priority) {
  const colors = {
    'high': 'bg-red-100 text-red-700',
    'medium': 'bg-yellow-100 text-yellow-700',
    'low': 'bg-green-100 text-green-700'
  };
  return colors[priority] || 'bg-gray-100 text-gray-700';
}
