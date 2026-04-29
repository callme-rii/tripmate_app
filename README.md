# TripMate - Complete Trip Planner Web App

A full-fledged, mobile-first AI travel planner web application with a clean MVC architecture.

## 📁 Project Structure

```
tripmate_app/
├── index.html                 # Main entry point
├── js/
│   ├── models/               # Data models
│   │   ├── User.js
│   │   ├── Trip.js
│   │   ├── Itinerary.js
│   │   ├── Activity.js
│   │   └── SavedPlace.js
│   ├── controllers/          # Business logic & state management
│   │   ├── AppState.js       # Central state management
│   │   ├── Router.js         # Navigation control
│   │   ├── AuthController.js # Authentication
│   │   ├── TripController.js # Trip management
│   │   ├── ActivityController.js # Activity management
│   │   └── SavedPlaceController.js # Saved places
│   └── utils/               # Helper functions
│       ├── helpers.js       # General utilities
│       └── dom.js           # DOM utilities
├── views/                   # HTML templates
│   ├── login.html
│   ├── register.html
│   ├── home-dashboard.html
│   ├── trip-detail.html
│   ├── explore-activities.html
│   ├── profile.html
│   └── saved-places.html
├── css/
│   └── styles.css          # Custom styles
├── data/                    # Sample data (optional)
└── README.md
```

## 🎯 Features

### Authentication
- User registration and login
- Demo user accounts for testing
- Session persistence using localStorage

### Trip Management
- Create, edit, and delete trips
- Set destination, dates, and budget
- View trip statistics
- Track trip status (planning, ongoing, completed)

### Itinerary & Activities
- Create daily itineraries
- Add activities with:
  - Title, category, location
  - Start/end times
  - Cost tracking
  - Priority levels
  - Notes and descriptions
- Organize activities by time
- Filter activities by category

### Saved Places
- Save favorite destinations
- Categorize places (restaurants, hotels, attractions)
- Rate and review places
- Filter by category
- Add coordinates for mapping

### User Profile
- Edit profile information
- Manage preferences (theme, currency, notifications)
- View account settings

## 🚀 Getting Started

### Quick Start with Live Server (VS Code)

1. **Install Live Server Extension** (if not already installed)
   - Open VS Code Extensions (Ctrl+Shift+X)
   - Search "Live Server" and install by Ritwick Dey
   - Reload VS Code

2. **Run the App**
   - Right-click `index.html`
   - Select **"Open with Live Server"**
   - Browser opens automatically at `http://localhost:5500`

3. **Login**
   - Enter **any email** (e.g., `test@example.com`)
   - Enter **any password** (e.g., `test123`)
   - Click Login (auto-creates user for testing)

4. **Start Planning!**
   - Click "Create New Trip"
   - Add activities to each day
   - Save places for future trips

### If CSS Doesn't Load
- **Hard refresh**: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Clear browser cache: Open F12 → Application → Clear storage → Reload

### Troubleshooting
See [LIVE_SERVER_SETUP.md](./LIVE_SERVER_SETUP.md) for detailed debugging guide

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| [README.md](./README.md) | Project overview (this file) |
| [QUICK_FIX_SUMMARY.md](./QUICK_FIX_SUMMARY.md) | What was fixed and why |
| [LIVE_SERVER_SETUP.md](./LIVE_SERVER_SETUP.md) | Complete Live Server guide & troubleshooting |
| [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) | For developers extending the app |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Design patterns and structure |

---

## 1. Open the app: Open `index.html` in a modern web browser
2. **Login with demo account**:
   - Email: `john@example.com`
   - Password: `password123`
   - Or email: `jane@example.com`
   - Password: `password123`

3. **Or register a new account**

## 💾 Data Storage

All data is stored in **localStorage** for persistence:
- User accounts
- Trips and itineraries
- Activities
- Saved places

Data is automatically saved when you make changes and loaded when the app starts.

## 🏗️ Architecture Overview

### Models (Data Layer)
Each model represents a core entity with validation and helper methods:
- **User**: User profiles and preferences
- **Trip**: Travel itineraries container
- **Itinerary**: Daily schedule for a trip
- **Activity**: Individual activities in a day
- **SavedPlace**: Bookmarked locations

### Controllers (Business Logic Layer)
Controllers manage data operations and business logic:
- **AppState**: Central state management using the Observer pattern
- **Router**: Navigation and view switching
- **AuthController**: User authentication
- **TripController**: Trip CRUD operations
- **ActivityController**: Activity management
- **SavedPlaceController**: Place management

### Views (Presentation Layer)
HTML templates that are dynamically loaded and rendered with data.

### Utilities
Helper functions for:
- Date/time formatting
- Currency formatting
- Form validation
- DOM manipulation
- Notifications

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Material Icons**: For intuitive icon usage
- **Custom Theme**: Blue and cyan color scheme
- **Mobile-First**: Optimized for all screen sizes

## 📝 Data Structures

### User
```javascript
{
  id: string,
  name: string,
  email: string,
  password: string,
  profilePicture: string|null,
  preferences: {
    theme: 'light'|'dark',
    notifications: boolean,
    currency: 'USD'|'EUR'|'GBP'|...
  }
}
```

### Trip
```javascript
{
  id: string,
  title: string,
  destination: string,
  startDate: Date,
  endDate: Date,
  userId: string,
  description: string,
  itineraries: Itinerary[],
  budget: number,
  status: 'planning'|'ongoing'|'completed'
}
```

### Activity
```javascript
{
  id: string,
  title: string,
  category: 'sight-seeing'|'dining'|'accommodation'|...,
  startTime: string (HH:MM),
  endTime: string (HH:MM),
  location: string,
  cost: number,
  priority: 'low'|'medium'|'high',
  notes: string,
  confirmations: {
    booking: boolean,
    reminder: boolean
  }
}
```

## 🔄 State Management

The app uses the **Observer Pattern** for state management:
1. `AppState` maintains centralized state
2. Controllers modify state through `appState` methods
3. Views subscribe to state changes
4. State automatically syncs to localStorage

## 🔌 Easy to Extend

Add new features by:
1. Creating a new Model in `js/models/`
2. Creating a new Controller in `js/controllers/`
3. Creating a new View in `views/`
4. Updating Router to include new routes

Example:
```javascript
// Create a new model
class Review {
  constructor(id, placeId, rating, comment) { ... }
}

// Create a controller
class ReviewController {
  addReview(placeId, rating, comment) { ... }
}

// Add route
router.routes['reviews'] = { template: 'reviews', protected: true };
```

## 🎓 Learning Resources

This app demonstrates:
- Clean Architecture (MVC pattern)
- State Management (Observer pattern)
- DOM Manipulation
- LocalStorage API
- ES6 Classes
- Array Methods and Functional Programming
- Responsive Design with Tailwind CSS

## ⚠️ Notes

- Passwords are stored in plaintext in localStorage for demo purposes. In production, use proper encryption and backend authentication.
- This is a client-side app. For production, add a backend API for data persistence.
- No external dependencies required - vanilla JavaScript and Tailwind CSS.

## 🚀 Future Enhancements

- Backend API integration
- Real-time synchronization
- Weather API integration
- Maps integration
- Export trip as PDF
- Share trip with friends
- AI-powered recommendations
- Offline mode with ServiceWorkers

---

Built with vanilla JavaScript, Tailwind CSS, and love for travel! 🌍✈️
