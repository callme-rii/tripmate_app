/**
 * Activity Controller
 * Handles all activity-related operations
 */
class ActivityController {
  constructor() {
    this.loadActivitiesFromStorage();
  }

  addActivityToItinerary(tripId, itineraryId, title, category, startTime = '', endTime = '', location = '') {
    const itinerary = appState.getItinerary(tripId, itineraryId);
    if (!itinerary) return null;

    const id = 'activity_' + Date.now();
    const activity = new Activity(id, itineraryId, title, category, startTime, endTime, location);
    
    appState.addActivityToItinerary(tripId, itineraryId, activity);
    this.saveActivitiesToStorage();
    
    return activity;
  }

  updateActivity(tripId, itineraryId, activityId, updates) {
    const itinerary = appState.getItinerary(tripId, itineraryId);
    if (!itinerary) return null;

    const activity = itinerary.activities.find(a => a.id === activityId);
    if (activity) {
      Object.assign(activity, updates);
      activity.updatedAt = new Date();
      itinerary.updateActivityOrder();
      this.saveActivitiesToStorage();
      return activity;
    }
    return null;
  }

  removeActivity(tripId, itineraryId, activityId) {
    appState.removeActivityFromItinerary(tripId, itineraryId, activityId);
    this.saveActivitiesToStorage();
  }

  getActivitiesByCategory(tripId) {
    const trip = appState.getTripById(tripId);
    if (!trip) return {};

    const categories = {};
    trip.itineraries.forEach(itinerary => {
      itinerary.activities.forEach(activity => {
        if (!categories[activity.category]) {
          categories[activity.category] = [];
        }
        categories[activity.category].push(activity);
      });
    });
    return categories;
  }

  getActivitiesByPriority(tripId) {
    const trip = appState.getTripById(tripId);
    if (!trip) return {};

    const priorities = { high: [], medium: [], low: [] };
    trip.itineraries.forEach(itinerary => {
      itinerary.activities.forEach(activity => {
        if (priorities[activity.priority]) {
          priorities[activity.priority].push(activity);
        }
      });
    });
    return priorities;
  }

  getTotalActivitiesCost(tripId) {
    const trip = appState.getTripById(tripId);
    if (!trip) return 0;

    return trip.itineraries.reduce((total, itinerary) => {
      return total + itinerary.getTotalCost();
    }, 0);
  }

  saveActivitiesToStorage() {
    const trips = appState.getTrips();
    localStorage.setItem('trips', JSON.stringify(trips.map(t => t.toJSON())));
  }

  loadActivitiesFromStorage() {
    // Activities are loaded with trips, so this is handled by TripController
  }

  // Sample data generator for testing
  generateSampleActivities(itinerary) {
    const sampleActivities = [
      {
        title: 'Breakfast at Local Cafe',
        category: 'dining',
        startTime: '08:00',
        endTime: '09:00',
        location: 'Downtown Area',
        cost: 15,
        priority: 'medium'
      },
      {
        title: 'Visit Local Museum',
        category: 'sight-seeing',
        startTime: '10:00',
        endTime: '12:30',
        location: 'City Center',
        cost: 25,
        priority: 'high'
      },
      {
        title: 'Lunch',
        category: 'dining',
        startTime: '13:00',
        endTime: '14:00',
        location: 'Restaurant District',
        cost: 20,
        priority: 'medium'
      },
      {
        title: 'Beach Time',
        category: 'beach',
        startTime: '15:00',
        endTime: '18:00',
        location: 'Main Beach',
        cost: 0,
        priority: 'high'
      },
      {
        title: 'Dinner Reservation',
        category: 'dining',
        startTime: '19:30',
        endTime: '21:00',
        location: 'Seaside Restaurant',
        cost: 60,
        priority: 'high'
      }
    ];

    return sampleActivities;
  }
}

const activityController = new ActivityController();
