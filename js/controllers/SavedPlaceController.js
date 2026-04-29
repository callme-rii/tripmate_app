/**
 * SavedPlace Controller
 * Handles saved places and recommendations
 */
class SavedPlaceController {
  constructor() {
    this.loadPlacesFromStorage();
  }

  addSavedPlace(name, category, location, latitude, longitude, rating = 0) {
    const user = appState.getCurrentUser();
    if (!user) return null;

    const id = 'place_' + Date.now();
    const place = new SavedPlace(id, user.id, name, category, location, latitude, longitude, rating);
    
    appState.addSavedPlace(place);
    this.savePlacesToStorage();
    
    return place;
  }

  updateSavedPlace(placeId, updates) {
    const place = appState.savedPlaces.find(p => p.id === placeId);
    if (place) {
      Object.assign(place, updates);
      this.savePlacesToStorage();
      return place;
    }
    return null;
  }

  removeSavedPlace(placeId) {
    appState.removeSavedPlace(placeId);
    this.savePlacesToStorage();
  }

  getSavedPlacesForCurrentUser() {
    const user = appState.getCurrentUser();
    return user ? appState.getUserSavedPlaces(user.id) : [];
  }

  getSavedPlacesByCategory(category) {
    return this.getSavedPlacesForCurrentUser().filter(place => place.category === category);
  }

  getPlacesNearby(latitude, longitude, radius = 5) {
    return this.getSavedPlacesForCurrentUser().filter(place => {
      const distance = this.calculateDistance(latitude, longitude, place.latitude, place.longitude);
      return distance <= radius;
    });
  }

  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  savePlacesToStorage() {
    localStorage.setItem('savedPlaces', JSON.stringify(appState.savedPlaces.map(p => p.toJSON())));
  }

  loadPlacesFromStorage() {
    const stored = localStorage.getItem('savedPlaces');
    if (stored) {
      try {
        const placesData = JSON.parse(stored);
        placesData.forEach(placeData => {
          const place = new SavedPlace(
            placeData.id,
            placeData.userId,
            placeData.name,
            placeData.category,
            placeData.location,
            placeData.latitude,
            placeData.longitude,
            placeData.rating
          );
          place.description = placeData.description;
          place.image = placeData.image;
          place.price = placeData.price;
          place.reviews = placeData.reviews;
          place.website = placeData.website;
          place.phone = placeData.phone;
          place.openingHours = placeData.openingHours;
          place.tags = placeData.tags;
          appState.addSavedPlace(place);
        });
      } catch (error) {
        console.error('Error loading saved places:', error);
      }
    }
  }

  // Sample data
  generateSamplePlaces() {
    return [
      {
        name: 'Taste of Home Cafe',
        category: 'restaurant',
        location: 'Downtown',
        latitude: 40.7128,
        longitude: -74.0060,
        rating: 4.5,
        price: '$$'
      },
      {
        name: 'Luxury Beach Resort',
        category: 'hotel',
        location: 'Beachfront',
        latitude: 40.5731,
        longitude: -73.9712,
        rating: 4.8,
        price: '$$$'
      },
      {
        name: 'City Museum',
        category: 'attraction',
        location: 'Cultural District',
        latitude: 40.7614,
        longitude: -73.9776,
        rating: 4.6,
        price: '$'
      }
    ];
  }
}

const savedPlaceController = new SavedPlaceController();
