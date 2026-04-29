/**
 * Trip Controller
 * Handles all trip-related operations
 */
class TripController {
  constructor() {
    this.loadTripsFromStorage();
  }

  createTrip(title, destination, startDate, endDate, description = '') {
    const user = appState.getCurrentUser();
    if (!user) return null;

    const id = 'trip_' + Date.now();
    const trip = new Trip(id, title, destination, startDate, endDate, user.id, description);
    
    appState.addTrip(trip);
    this.saveTripsToStorage();
    
    return trip;
  }

  updateTrip(tripId, updates) {
    const trip = appState.getTripById(tripId);
    if (trip) {
      Object.assign(trip, updates);
      trip.updatedAt = new Date();
      appState.updateTrip(tripId, updates);
      this.saveTripsToStorage();
      return trip;
    }
    return null;
  }

  deleteTrip(tripId) {
    appState.deleteTrip(tripId);
    this.saveTripsToStorage();
  }

  getTripsForCurrentUser() {
    const user = appState.getCurrentUser();
    return user ? appState.getUserTrips(user.id) : [];
  }

  getUpcomingTrips() {
    return this.getTripsForCurrentUser().filter(trip => trip.startDate > new Date());
  }

  getCompletedTrips() {
    return this.getTripsForCurrentUser().filter(trip => trip.endDate < new Date());
  }

  getTripStats(tripId) {
    const trip = appState.getTripById(tripId);
    if (!trip) return null;

    return {
      totalActivities: trip.itineraries.reduce((sum, it) => sum + it.activities.length, 0),
      totalDays: trip.getDuration(),
      totalBudget: trip.calculateBudget(),
      activitiesByCategory: this.getActivitiesByCategory(trip)
    };
  }

  getActivitiesByCategory(trip) {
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

  addItineraryToTrip(tripId, day, date, title = '') {
    const trip = appState.getTripById(tripId);
    if (!trip) return null;

    const id = 'itinerary_' + Date.now();
    const itinerary = new Itinerary(id, tripId, day, date, title);
    
    appState.addItineraryToTrip(tripId, itinerary);
    this.saveTripsToStorage();
    
    return itinerary;
  }

  removeItinerary(tripId, itineraryId) {
    appState.removeItineraryFromTrip(tripId, itineraryId);
    this.saveTripsToStorage();
  }

  saveTripsToStorage() {
    const trips = appState.getTrips();
    localStorage.setItem('trips', JSON.stringify(trips.map(t => t.toJSON())));
  }

  loadTripsFromStorage() {
    const stored = localStorage.getItem('trips');
    if (stored) {
      try {
        const tripsData = JSON.parse(stored);
        // Reconstruct Trip objects from stored data
        tripsData.forEach(tripData => {
          const trip = new Trip(
            tripData.id,
            tripData.title,
            tripData.destination,
            tripData.startDate,
            tripData.endDate,
            tripData.userId,
            tripData.description
          );
          trip.budget = tripData.budget;
          trip.status = tripData.status;
          trip.coverImage = tripData.coverImage;
          trip.tags = tripData.tags;

          // Reconstruct itineraries
          if (tripData.itineraries) {
            tripData.itineraries.forEach(itData => {
              const itinerary = new Itinerary(itData.id, itData.tripId, itData.day, itData.date, itData.title);
              itinerary.notes = itData.notes;

              // Reconstruct activities
              if (itData.activities) {
                itData.activities.forEach(actData => {
                  const activity = new Activity(
                    actData.id,
                    actData.itineraryId,
                    actData.title,
                    actData.category,
                    actData.startTime,
                    actData.endTime,
                    actData.location
                  );
                  activity.description = actData.description;
                  activity.cost = actData.cost;
                  activity.priority = actData.priority;
                  activity.notes = actData.notes;
                  activity.tags = actData.tags;
                  activity.images = actData.images;
                  activity.confirmations = actData.confirmations;
                  itinerary.addActivity(activity);
                });
              }

              trip.addItinerary(itinerary);
            });
          }

          appState.addTrip(trip);
        });
      } catch (error) {
        console.error('Error loading trips:', error);
      }
    }
  }
}

const tripController = new TripController();
