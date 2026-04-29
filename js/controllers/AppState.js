/**
 * AppState Controller
 * Central state management for the entire application
 */
class AppState {
  constructor() {
    this.currentUser = null;
    this.trips = [];
    this.savedPlaces = [];
    this.currentTrip = null;
    this.observers = [];
  }

  // Observer pattern for state changes
  subscribe(observer) {
    this.observers.push(observer);
  }

  notify(state) {
    this.observers.forEach(observer => observer(state));
  }

  // User Management
  setCurrentUser(user) {
    this.currentUser = user;
    this.notify({ type: 'USER_CHANGED', user });
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isAuthenticated() {
    return this.currentUser !== null;
  }

  // Trip Management
  addTrip(trip) {
    this.trips.push(trip);
    this.notify({ type: 'TRIP_ADDED', trip });
  }

  getTrips() {
    return this.trips;
  }

  getUserTrips(userId) {
    return this.trips.filter(trip => trip.userId === userId);
  }

  getTripById(tripId) {
    return this.trips.find(trip => trip.id === tripId);
  }

  updateTrip(tripId, updates) {
    const trip = this.getTripById(tripId);
    if (trip) {
      Object.assign(trip, updates);
      trip.updatedAt = new Date();
      this.notify({ type: 'TRIP_UPDATED', trip });
    }
  }

  deleteTrip(tripId) {
    this.trips = this.trips.filter(trip => trip.id !== tripId);
    if (this.currentTrip?.id === tripId) {
      this.currentTrip = null;
    }
    this.notify({ type: 'TRIP_DELETED', tripId });
  }

  setCurrentTrip(trip) {
    this.currentTrip = trip;
    this.notify({ type: 'TRIP_SELECTED', trip });
  }

  // Itinerary Management
  addItineraryToTrip(tripId, itinerary) {
    const trip = this.getTripById(tripId);
    if (trip) {
      trip.addItinerary(itinerary);
      this.notify({ type: 'ITINERARY_ADDED', trip, itinerary });
    }
  }

  removeItineraryFromTrip(tripId, itineraryId) {
    const trip = this.getTripById(tripId);
    if (trip) {
      trip.removeItinerary(itineraryId);
      this.notify({ type: 'ITINERARY_REMOVED', trip, itineraryId });
    }
  }

  getItinerary(tripId, itineraryId) {
    const trip = this.getTripById(tripId);
    return trip?.itineraries.find(i => i.id === itineraryId);
  }

  // Activity Management
  addActivityToItinerary(tripId, itineraryId, activity) {
    const itinerary = this.getItinerary(tripId, itineraryId);
    if (itinerary) {
      itinerary.addActivity(activity);
      this.notify({ type: 'ACTIVITY_ADDED', activity, itinerary });
    }
  }

  removeActivityFromItinerary(tripId, itineraryId, activityId) {
    const itinerary = this.getItinerary(tripId, itineraryId);
    if (itinerary) {
      itinerary.removeActivity(activityId);
      this.notify({ type: 'ACTIVITY_REMOVED', activityId, itinerary });
    }
  }

  // Saved Places Management
  addSavedPlace(place) {
    this.savedPlaces.push(place);
    this.notify({ type: 'PLACE_SAVED', place });
  }

  removeSavedPlace(placeId) {
    this.savedPlaces = this.savedPlaces.filter(p => p.id !== placeId);
    this.notify({ type: 'PLACE_REMOVED', placeId });
  }

  getUserSavedPlaces(userId) {
    return this.savedPlaces.filter(place => place.userId === userId);
  }

  // Persistence (localStorage)
  saveToLocalStorage() {
    const state = {
      currentUser: this.currentUser?.toJSON(),
      trips: this.trips.map(t => t.toJSON()),
      savedPlaces: this.savedPlaces.map(p => p.toJSON())
    };
    localStorage.setItem('appState', JSON.stringify(state));
  }

  loadFromLocalStorage() {
    const state = localStorage.getItem('appState');
    if (state) {
      const data = JSON.parse(state);
      // Reconstruct objects from JSON (simplified)
      console.log('Loaded state:', data);
      return data;
    }
    return null;
  }
}

// Singleton instance
const appState = new AppState();
