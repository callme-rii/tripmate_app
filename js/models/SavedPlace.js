/**
 * SavedPlace Model
 * Represents a place saved by user for potential future trips
 */
class SavedPlace {
  constructor(id, userId, name, category, location, latitude, longitude, rating = 0) {
    this.id = id;
    this.userId = userId;
    this.name = name;
    this.category = category; // e.g., 'restaurant', 'hotel', 'attraction'
    this.location = location;
    this.latitude = latitude;
    this.longitude = longitude;
    this.rating = rating;
    this.description = '';
    this.image = null;
    this.price = null;
    this.reviews = [];
    this.website = null;
    this.phone = null;
    this.openingHours = null;
    this.tags = [];
    this.savedAt = new Date();
  }

  getCategoryIcon() {
    const icons = {
      'restaurant': 'restaurant',
      'hotel': 'hotel',
      'attraction': 'place',
      'beach': 'beach_access',
      'museum': 'museum',
      'park': 'park',
      'shopping': 'shopping_bag',
      'entertainment': 'theaters'
    };
    return icons[this.category] || 'place';
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      name: this.name,
      category: this.category,
      categoryIcon: this.getCategoryIcon(),
      location: this.location,
      latitude: this.latitude,
      longitude: this.longitude,
      rating: this.rating,
      description: this.description,
      image: this.image,
      price: this.price,
      reviews: this.reviews,
      website: this.website,
      phone: this.phone,
      openingHours: this.openingHours,
      tags: this.tags,
      savedAt: this.savedAt
    };
  }
}
