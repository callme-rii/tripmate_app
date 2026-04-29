// Sample seed data - uncomment to load on first visit
// This is useful for testing before integrating with a backend

const SEED_DATA = {
  sampleTrip: {
    title: "Summer in Europe",
    destination: "Paris & Barcelona",
    startDate: "2024-06-15",
    endDate: "2024-06-30",
    description: "Exploring the culture, art, and cuisine of two amazing European cities."
  },

  sampleActivities: [
    {
      title: "Arrive at Paris CDG",
      category: "transport",
      startTime: "14:30",
      endTime: "15:45",
      location: "Charles de Gaulle Airport",
      cost: 0,
      priority: "high",
      description: "Flight arrival and transfer to hotel"
    },
    {
      title: "Check-in to Hotel",
      category: "accommodation",
      startTime: "17:00",
      endTime: "18:00",
      location: "Left Bank, Paris",
      cost: 120,
      priority: "high",
      description: "4-star boutique hotel with Seine view"
    },
    {
      title: "Eiffel Tower Visit",
      category: "sight-seeing",
      startTime: "09:00",
      endTime: "12:00",
      location: "Champ de Mars",
      cost: 25,
      priority: "high",
      description: "Skip-the-line tickets included"
    },
    {
      title: "Lunch at Café de Flore",
      category: "dining",
      startTime: "12:30",
      endTime: "14:00",
      location: "Saint-Germain-des-Prés",
      cost: 45,
      priority: "medium",
      description: "Historic café, make a reservation"
    },
    {
      title: "Louvre Museum",
      category: "sight-seeing",
      startTime: "14:30",
      endTime: "18:00",
      location: "1st Arrondissement",
      cost: 20,
      priority: "high",
      description: "Mona Lisa and more"
    },
    {
      title: "Seine River Cruise",
      category: "adventure",
      startTime: "19:00",
      endTime: "20:30",
      location: "Port de la Bourdonnais",
      cost: 18,
      priority: "medium",
      description: "Evening cruise with wine"
    }
  ],

  samplePlaces: [
    {
      name: "L'Astrance",
      category: "restaurant",
      location: "Paris, France",
      latitude: 48.8652,
      longitude: 2.2897,
      rating: 4.8,
      description: "Three-Michelin-star French restaurant"
    },
    {
      name: "Le Bristol",
      category: "hotel",
      location: "Paris, France",
      latitude: 48.8698,
      longitude: 2.3066,
      rating: 4.7,
      description: "Luxury 5-star hotel on Champs-Élysées"
    },
    {
      name: "Sagrada Familia",
      category: "attraction",
      location: "Barcelona, Spain",
      latitude: 41.4036,
      longitude: 2.1744,
      rating: 4.6,
      description: "Gaudí's masterpiece basilica"
    },
    {
      name: "La Boqueria Market",
      category: "shopping",
      location: "Barcelona, Spain",
      latitude: 41.3820,
      longitude: 2.1708,
      rating: 4.5,
      description: "Famous food market on Las Ramblas"
    },
    {
      name: "Beach Club Cabaret",
      category: "entertainment",
      location: "Barcelona, Spain",
      latitude: 41.3733,
      longitude: 2.0919,
      rating: 4.4,
      description: "Beach club with live shows"
    }
  ]
};

/**
 * Load seed data for first-time users or testing
 * Call this function in app.js if you want initial data
 */
function loadSeedData() {
  const user = appState.getCurrentUser();
  if (!user) return;

  // Check if already has trips
  if (tripController.getTripsForCurrentUser().length > 0) {
    console.log('User already has trips, skipping seed data');
    return;
  }

  console.log('Loading seed data...');

  // Create sample trip
  const trip = tripController.createTrip(
    SEED_DATA.sampleTrip.title,
    SEED_DATA.sampleTrip.destination,
    SEED_DATA.sampleTrip.startDate,
    SEED_DATA.sampleTrip.endDate,
    SEED_DATA.sampleTrip.description
  );

  if (trip) {
    // Add 3 days of itinerary
    for (let day = 1; day <= 3; day++) {
      const date = new Date(trip.startDate);
      date.setDate(date.getDate() + day - 1);
      const itinerary = tripController.addItineraryToTrip(trip.id, day, date);
      
      // Add activities to first day
      if (day === 1) {
        const activities = [
          SEED_DATA.sampleActivities[0],
          SEED_DATA.sampleActivities[1]
        ];
        activities.forEach(act => {
          const activity = activityController.addActivityToItinerary(
            trip.id,
            itinerary.id,
            act.title,
            act.category,
            act.startTime,
            act.endTime,
            act.location
          );
          if (activity) {
            activity.cost = act.cost;
            activity.priority = act.priority;
            activity.description = act.description;
          }
        });
      }
      // Add activities to second day
      else if (day === 2) {
        const activities = [
          SEED_DATA.sampleActivities[2],
          SEED_DATA.sampleActivities[3],
          SEED_DATA.sampleActivities[4],
          SEED_DATA.sampleActivities[5]
        ];
        activities.forEach(act => {
          const activity = activityController.addActivityToItinerary(
            trip.id,
            itinerary.id,
            act.title,
            act.category,
            act.startTime,
            act.endTime,
            act.location
          );
          if (activity) {
            activity.cost = act.cost;
            activity.priority = act.priority;
            activity.description = act.description;
          }
        });
      }
    }

    // Add saved places
    SEED_DATA.samplePlaces.forEach(place => {
      const saved = savedPlaceController.addSavedPlace(
        place.name,
        place.category,
        place.location,
        place.latitude,
        place.longitude,
        place.rating
      );
      if (saved) {
        saved.description = place.description;
      }
    });

    console.log('Seed data loaded successfully!');
  }
}

// To use seed data, add this to app.js after user is authenticated:
// loadSeedData();
