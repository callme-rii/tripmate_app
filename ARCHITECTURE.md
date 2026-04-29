# Architecture & Design Patterns

## Overview

The TripMate application uses several well-established design patterns to create maintainable, scalable code:

## 1. Model-View-Controller (MVC)

### Separation of Concerns
```
┌─────────────────────────────────────────────────────┐
│                  VIEW LAYER                          │
│  (HTML Templates in views/)                          │
│  Responsible for: User Interface, User Interaction   │
└────────────────────┬────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────┐
│              CONTROLLER LAYER                        │
│  (JavaScript Controllers)                            │
│  Responsible for: Business Logic, State Management   │
└────────────────────┬────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────┐
│                 MODEL LAYER                          │
│  (JavaScript Classes)                               │
│  Responsible for: Data Structure, Data Validation    │
└─────────────────────────────────────────────────────┘
```

### Benefits
- **Modularity**: Each layer has single responsibility
- **Testability**: Can test models and controllers independently
- **Maintainability**: Changes to UI don't affect business logic
- **Scalability**: Easy to add features without breaking existing code

## 2. Observer Pattern

Used for reactive state management:

```javascript
// Publishers (Subjects)
class AppState {
  observers = [];
  
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  notify(state) {
    this.observers.forEach(observer => observer(state));
  }
}

// Subscribers (Observers)
appState.subscribe((state) => {
  if (state.type === 'TRIP_ADDED') {
    renderTrips(); // Update UI reactively
  }
});
```

### Use Cases
- State change notifications
- UI updates when data changes
- Decoupled components communication

## 3. Singleton Pattern

Used for global application instances:

```javascript
// Single instance of each controller
const appState = new AppState();
const router = new Router();
const authController = new AuthController();
const tripController = new TripController();

// Every module accesses the same instance
tripController.createTrip(...);
appState.addTrip(trip);
```

### Benefits
- Global access point
- Memory efficient
- Prevents multiple instances confusion

## 4. Repository Pattern

Controllers act as repositories for data access:

```javascript
class TripController {
  // Repository methods
  createTrip() { /* ... */ }
  updateTrip() { /* ... */ }
  deleteTrip() { /* ... */ }
  getTripById() { /* ... */ }
  
  // Persistence
  saveToLocalStorage() { /* ... */ }
  loadFromLocalStorage() { /* ... */ }
}
```

### Benefits
- Centralized data access
- Easy to switch storage (localStorage → API)
- Consistent data operations

## 5. Factory Pattern

Models act as factories for object creation:

```javascript
// Creating objects through constructors
const trip = new Trip(id, title, destination, startDate, endDate, userId);
const activity = new Activity(id, itineraryId, title, category);

// With validation and defaults
class User {
  constructor(id, name, email, password, profilePicture = null, preferences = {}) {
    this.preferences = {
      theme: 'light',
      notifications: true,
      currency: 'USD',
      ...preferences
    };
  }
}
```

## 6. Dependency Injection

Controllers depend on Models but receive them (not create):

```javascript
// Models are injected into AppState
class AppState {
  constructor() {
    this.trips = [];      // Will hold Trip instances
    this.currentUser = null; // Will hold User instance
  }
  
  // Receives models from controllers
  addTrip(trip) {
    this.trips.push(trip); // Expects Trip instance
  }
}

// Controllers create models and pass to AppState
const trip = new Trip(...);
appState.addTrip(trip);
```

## Data Flow Diagram

```
User Interaction (Click Button)
         ↓
    Event Listener
         ↓
    Controller Method
    ├─ Validate Input
    ├─ Create/Update Model
    ├─ Update AppState
    └─ Call notification
         ↓
    AppState Notifies
    ├─ Subscribers
    ├─ View Re-renders
    └─ Save to Storage
         ↓
    UI Updated
```

## State Management Flow

```javascript
// 1. User Action
document.getElementById('create-trip-btn').addEventListener('click', () => {
  // 2. Controller receives input
  const trip = tripController.createTrip(title, destination, start, end);
  // 3. Model created
  // 4. AppState notified
  // 5. Observers (Views) updated
  // 6. Storage persisted
});
```

## Dependency Graph

```
┌────────────────────────┐
│   HTML Templates       │
│    (Views)            │
└────────┬───────────────┘
         │ loads/listens
         ↓
┌────────────────────────┐
│   Controllers          │
│  (AppState, Router,    │
│   AuthController, etc) │
└────────┬───────────────┘
         │ operates on
         ↓
┌────────────────────────┐
│   Models              │
│  (User, Trip,         │
│   Activity, etc)      │
└────────┬───────────────┘
         │ persists to
         ↓
┌────────────────────────┐
│   localStorage         │
│   (Data Storage)       │
└────────────────────────┘
```

## Code Organization by Responsibility

### Models (What is it?)
- Define data structure
- Contain properties
- Include helper methods
- Validate data
- Convert to JSON

```javascript
class Trip {
  constructor(id, title, destination, startDate, endDate, userId) {
    this.id = id;
    this.title = title;
    this.destination = destination;
    // ...
  }
  
  getDuration() { /* ... */ }
  calculateBudget() { /* ... */ }
  toJSON() { /* ... */ }
}
```

### Controllers (What to do with it?)
- CRUD operations
- Business logic
- State mutations
- Data validation
- Storage management

```javascript
class TripController {
  createTrip(title, destination, startDate, endDate) {
    // Validate
    // Create model
    // Update state
    // Persist
  }
}
```

### Views (Show it)
- Display data
- Handle user input
- Call controller methods
- Re-render on change
- No business logic

```html
<script>
// In HTML/view
document.getElementById('create-btn').addEventListener('click', () => {
  const trip = tripController.createTrip(title, destination, start, end);
  renderTrips(); // Re-render
});
</script>
```

## State Immutability

While not enforced, follow these principles:

```javascript
// ✓ Good: Controller updates model and notifies
const trip = tripController.getTripById(tripId);
trip.title = newTitle; // Allowed
trip.updatedAt = new Date();
appState.updateTrip(tripId, { title: newTitle });

// ✓ Better: Use controller methods
tripController.updateTrip(tripId, { title: newTitle });

// ✗ Avoid: Direct mutation without notification
appState.trips[0].title = 'New Title'; // Subscribers don't know
```

## Error Handling Pattern

```javascript
class TripController {
  createTrip(title, destination, startDate, endDate) {
    // Input validation
    if (!title || title.length === 0) {
      return { success: false, error: 'Title required' };
    }
    
    // Create and add
    const trip = new Trip(generateId(), title, destination, startDate, endDate, userId);
    appState.addTrip(trip);
    
    return { success: true, trip };
  }
}

// Usage
const result = tripController.createTrip(...);
if (!result.success) {
  showNotification(result.error, 'error');
} else {
  showNotification('Trip created!', 'success');
}
```

## Testing Strategy

With this architecture, testing is straightforward:

```javascript
// Test Models
const trip = new Trip('1', 'Paris', 'France', date1, date2, 'user1');
assert(trip.getDuration() === 7);

// Test Controllers
const result = tripController.createTrip('Paris', 'France', date1, date2);
assert(result.success === true);
assert(appState.getTrips().length === 1);

// Test Utils
assert(formatCurrency(100) === '$100.00');
assert(validateEmail('test@example.com') === true);
```

## Scaling Considerations

As the app grows:

1. **More Models**: Add more classes for new entities
2. **More Controllers**: Create specialized controllers for complex features
3. **More Views**: Add views for new pages
4. **API Integration**: Replace localStorage with API calls
5. **State Management Library**: Eventually use Redux/Vuex if needed
6. **Type Safety**: Consider TypeScript for type checking

## Summary

The TripMate architecture provides:
- ✅ Clear separation of concerns
- ✅ Easy to understand and modify
- ✅ Scalable for future growth
- ✅ Minimal dependencies
- ✅ Good for learning design patterns
- ✅ Ready for API integration
- ✅ Maintainable codebase

This is an ideal structure for:
- Learning clean code principles
- Medium-sized web applications
- Educational projects
- MVP (Minimum Viable Product) development
