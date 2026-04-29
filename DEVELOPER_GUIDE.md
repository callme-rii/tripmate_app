# Developer Guide - TripMate App

## Quick Start for Developers

### 1. Project Overview
This is a **Model-View-Controller (MVC)** architecture trip planner application built with vanilla JavaScript and Tailwind CSS. It demonstrates clean code principles, easy-to-understand patterns, and maintainable structure.

### 2. File Structure Explained

#### **Models** (`js/models/`)
These are data blueprints with built-in methods for manipulation:

- **User.js**: User account and preferences
  - Methods: `updateProfile()`, `toJSON()`
  - Properties: name, email, preferences, createdAt

- **Trip.js**: Travel container with dates and itineraries
  - Methods: `addItinerary()`, `getDuration()`, `calculateBudget()`
  - Properties: title, destination, startDate, endDate, itineraries[]

- **Itinerary.js**: Daily schedule within a trip
  - Methods: `addActivity()`, `getTotalCost()`, `getDayLabel()`
  - Properties: activities[], date, notes

- **Activity.js**: Individual activity in a day
  - Methods: `getCategoryIcon()`, `getDuration()`
  - Properties: title, category, time, location, cost, priority

- **SavedPlace.js**: Bookmarked location for future trips
  - Methods: `getCategoryIcon()`
  - Properties: name, category, coordinates, rating, reviews

#### **Controllers** (`js/controllers/`)
Business logic layer - handles operations on data:

- **AppState.js**: Central state management
  - Observer pattern for reactive updates
  - Methods: `addTrip()`, `updateTrip()`, `setCurrentUser()`
  - Features: localStorage persistence, state notifications

- **Router.js**: Navigation and page switching
  - Single Page Application (SPA) router
  - Methods: `navigate()`, `loadView()`
  - Features: URL history management, protected routes

- **AuthController.js**: User authentication
  - Methods: `register()`, `login()`, `logout()`, `updateUserProfile()`
  - Features: User storage, session management

- **TripController.js**: Trip operations
  - Methods: `createTrip()`, `updateTrip()`, `deleteTrip()`
  - Features: Trip statistics, localStorage sync

- **ActivityController.js**: Activity operations
  - Methods: `addActivityToItinerary()`, `updateActivity()`
  - Features: Category filtering, cost calculation

- **SavedPlaceController.js**: Saved place operations
  - Methods: `addSavedPlace()`, `getSavedPlacesByCategory()`
  - Features: Distance calculation, place filtering

#### **Utilities** (`js/utils/`)
Helper functions for common tasks:

- **helpers.js**: General utilities
  - `formatDate()`, `formatCurrency()`, `generateId()`
  - `validateEmail()`, `validatePassword()`
  - `showNotification()`, `debounce()`

- **dom.js**: DOM manipulation helpers
  - `getElement()`, `query()`, `queryAll()`
  - `createElement()`, `addClass()`, `removeClass()`
  - `addEventListeners()`, `setAttributes()`

#### **Views** (`views/`)
HTML templates dynamically loaded by Router:

- **login.html**: Authentication page
- **register.html**: User registration
- **home-dashboard.html**: Main dashboard
- **trip-detail.html**: Trip overview
- **trip-setup.html**: Edit trip details
- **explore-activities.html**: Activity management
- **itinerary-timeline.html**: Visual timeline
- **saved-places.html**: Bookmarked locations
- **profile.html**: User settings

### 3. Data Flow

```
User Action (Button Click)
    ↓
Event Listener (HTML)
    ↓
Controller Method (AppState, TripController, etc.)
    ↓
Model Update (Trip.js, Activity.js, etc.)
    ↓
AppState Notification (Observer Pattern)
    ↓
View Re-render (JavaScript in HTML)
    ↓
localStorage Sync (Persistence)
```

### 4. Adding a New Feature

#### Example: Add "Collaborators" to Trip

**Step 1: Create Model** (`js/models/Collaborator.js`)
```javascript
class Collaborator {
  constructor(id, userId, tripId, role = 'viewer') {
    this.id = id;
    this.userId = userId;
    this.tripId = tripId;
    this.role = role; // 'owner', 'editor', 'viewer'
    this.addedAt = new Date();
  }
}
```

**Step 2: Update Trip Model**
```javascript
// Add to Trip class
addCollaborator(collaborator) {
  this.collaborators.push(collaborator);
}

removeCollaborator(collaboratorId) {
  this.collaborators = this.collaborators.filter(c => c.id !== collaboratorId);
}
```

**Step 3: Create Controller** (`js/controllers/CollaboratorController.js`)
```javascript
class CollaboratorController {
  addCollaboratorToTrip(tripId, userId, role) {
    const trip = appState.getTripById(tripId);
    const collaborator = new Collaborator(generateId('collab'), userId, tripId, role);
    trip.addCollaborator(collaborator);
    appState.notify({ type: 'COLLABORATOR_ADDED', collaborator });
  }
}
```

**Step 4: Create View** (`views/collaborators.html`)
```html
<!-- HTML for managing collaborators -->
```

**Step 5: Update Router**
```javascript
router.routes['collaborators'] = { 
  template: 'collaborators', 
  protected: true 
};
```

**Step 6: Add to index.html**
```html
<script src="js/controllers/CollaboratorController.js"></script>
```

### 5. State Management Details

#### Observer Pattern
AppState uses observers to notify views of changes:

```javascript
// Subscribe to changes
appState.subscribe((state) => {
  if (state.type === 'TRIP_ADDED') {
    console.log('New trip added:', state.trip);
    renderTrips(); // Update UI
  }
});

// Trigger notification
appState.addTrip(newTrip); // Automatically notifies subscribers
```

#### LocalStorage Persistence
Data is saved to localStorage automatically:

```javascript
// Automatic saving in controllers
tripController.saveTripsToStorage();

// Manual save
appState.saveToLocalStorage();

// Manual load
appState.loadFromLocalStorage();
```

### 6. Form Validation

Use utilities in `helpers.js`:

```javascript
if (!validateEmail(email)) {
  showNotification('Invalid email', 'error');
  return;
}

if (!validatePassword(password)) {
  showNotification('Password must be 6+ characters', 'error');
  return;
}
```

### 7. Styling Guide

#### Using Tailwind Classes
- Primary color: `bg-primary`, `text-primary`
- Secondary: `bg-secondary`, `text-secondary`
- Spacing: `px-4`, `py-2`, `mb-6`, `gap-4`
- Responsive: `md:grid-cols-2`, `lg:max-w-4xl`

#### Custom CSS
Add custom styles in `css/styles.css`:
```css
.custom-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
```

### 8. Debugging Tips

#### Check AppState
```javascript
// In browser console
console.log(appState.getTrips());
console.log(appState.getCurrentUser());
console.log(localStorage.getItem('trips')); // View stored data
```

#### Add Console Logs
```javascript
// In controllers
console.log('Trip created:', trip);

// In views
console.log('Rendering activities:', activities);
```

#### Browser DevTools
- **Inspect Elements**: Check HTML structure
- **Console**: Debug JavaScript errors
- **Application > LocalStorage**: View saved data
- **Network**: Monitor API calls (future backend)

### 9. Testing Locally

#### Load Sample Data
```javascript
// In console
const sampleTrip = tripController.createTrip(
  'Test Trip', 
  'Paris', 
  '2024-06-01', 
  '2024-06-07'
);
```

#### Clear Data
```javascript
// In console
localStorage.clear();
location.reload();
```

### 10. Performance Optimization

#### Current Implementation
- Minimal DOM manipulation
- Efficient event delegation
- LocalStorage caching
- Debounced search (utilities ready)

#### Future Optimizations
- Virtual scrolling for large lists
- Lazy loading of images
- Service Workers for offline
- Code splitting for views

### 11. Browser Compatibility

**Requires Modern Browser:**
- ES6 Classes ✓
- Fetch API ✓
- LocalStorage ✓
- CSS Grid/Flexbox ✓

**Tested on:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 12. Common Patterns Used

#### Factory Pattern (Models)
```javascript
const trip = new Trip(id, title, destination, startDate, endDate, userId);
```

#### Observer Pattern (AppState)
```javascript
appState.subscribe(observer);
appState.notify(state);
```

#### Singleton Pattern (Controllers)
```javascript
const appState = new AppState(); // Single instance
const router = new Router(); // Single instance
```

#### Delegation Pattern (Event Listeners)
```javascript
addEventListeners('.activity-item', 'click', handleActivityClick);
```

### 13. Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| View not updating | Check Router.navigate(), ensure appState notifies |
| Data not persisting | Call saveToLocalStorage(), check localStorage |
| Form validation fails | Use validateEmail/Password from helpers.js |
| Styling issues | Check Tailwind class names, custom CSS in styles.css |
| JavaScript errors | Open DevTools > Console, check for syntax errors |

### 14. Code Style

**Follow these conventions:**
- camelCase for variables and methods
- PascalCase for classes
- UPPER_CASE for constants
- Comments for complex logic
- Descriptive variable names
- DRY (Don't Repeat Yourself)

Example:
```javascript
// Good
const userTrips = tripController.getTripsForCurrentUser();

// Avoid
const trips = tripController.getTripsForCurrentUser();
const x = trips.filter(t => t.status === 'active');
```

### 15. Extending with Backend

When ready to add a backend:

1. **Keep Models unchanged** - They represent data structure
2. **Update Controllers** to call APIs:
   ```javascript
   async addTrip(title, destination, startDate, endDate) {
     const response = await fetch('/api/trips', {
       method: 'POST',
       body: JSON.stringify({ title, destination, startDate, endDate })
     });
     const trip = await response.json();
     appState.addTrip(trip);
   }
   ```
3. **Remove localStorage** sync when using backend
4. **Add error handling** for network failures

---

## API Reference

### AppState Methods
- `setCurrentUser(user)` - Set logged in user
- `addTrip(trip)` - Add new trip
- `getTripById(tripId)` - Find trip by ID
- `updateTrip(tripId, updates)` - Update trip
- `deleteTrip(tripId)` - Delete trip
- `notify(state)` - Notify observers
- `subscribe(observer)` - Add observer
- `saveToLocalStorage()` - Persist to storage

### Router Methods
- `navigate(page, params)` - Navigate to page
- `loadView(templateName, params)` - Load HTML template
- `handlePopState()` - Handle browser back/forward

### TripController Methods
- `createTrip(title, dest, start, end, desc)` - New trip
- `updateTrip(tripId, updates)` - Update trip
- `deleteTrip(tripId)` - Delete trip
- `getTripsForCurrentUser()` - User's trips
- `getTripStats(tripId)` - Trip statistics

---

Happy coding! 🚀
