/**
 * Activity Model
 * Represents a single activity/event in an itinerary
 */
class Activity {
  constructor(id, itineraryId, title, category, startTime = '', endTime = '', location = '') {
    this.id = id;
    this.itineraryId = itineraryId;
    this.title = title;
    this.category = category; // e.g., 'sight-seeing', 'dining', 'accommodation', 'transport', 'adventure'
    this.startTime = startTime; // HH:MM format
    this.endTime = endTime; // HH:MM format
    this.location = location;
    this.description = '';
    this.cost = 0;
    this.priority = 'medium'; // low, medium, high
    this.notes = '';
    this.tags = [];
    this.images = [];
    this.confirmations = {
      booking: false,
      reminder: false
    };
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  getCategoryIcon() {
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
    return icons[this.category] || 'event';
  }

  getDuration() {
    if (!this.startTime || !this.endTime) return null;
    const start = new Date(`1970-01-01 ${this.startTime}`);
    const end = new Date(`1970-01-01 ${this.endTime}`);
    const diff = end - start;
    return Math.floor(diff / (1000 * 60)); // minutes
  }

  toJSON() {
    return {
      id: this.id,
      itineraryId: this.itineraryId,
      title: this.title,
      category: this.category,
      categoryIcon: this.getCategoryIcon(),
      startTime: this.startTime,
      endTime: this.endTime,
      location: this.location,
      description: this.description,
      cost: this.cost,
      priority: this.priority,
      notes: this.notes,
      tags: this.tags,
      images: this.images,
      confirmations: this.confirmations,
      duration: this.getDuration(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
