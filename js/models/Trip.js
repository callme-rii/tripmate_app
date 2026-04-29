/**
 * Trip Model
 * Represents a complete trip with destination, dates, and itinerary
 */
class Trip {
  constructor(id, title, destination, startDate, endDate, userId, description = '') {
    this.id = id;
    this.title = title;
    this.destination = destination;
    this.startDate = new Date(startDate);
    this.endDate = new Date(endDate);
    this.userId = userId;
    this.description = description;
    this.itineraries = []; // Array of Itinerary objects
    this.budget = 0;
    this.status = 'planning'; // planning, ongoing, completed
    this.coverImage = null;
    this.tags = [];
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  addItinerary(itinerary) {
    this.itineraries.push(itinerary);
    this.updatedAt = new Date();
  }

  removeItinerary(itineraryId) {
    this.itineraries = this.itineraries.filter(i => i.id !== itineraryId);
    this.updatedAt = new Date();
  }

  getItineraryByDay(dayIndex) {
    return this.itineraries.find(i => i.day === dayIndex);
  }

  getDuration() {
    const timeDiff = this.endDate - this.startDate;
    return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
  }

  calculateBudget() {
    return this.itineraries.reduce((total, itinerary) => {
      return total + itinerary.activities.reduce((sum, activity) => sum + (activity.cost || 0), 0);
    }, 0);
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      destination: this.destination,
      startDate: this.startDate,
      endDate: this.endDate,
      userId: this.userId,
      description: this.description,
      budget: this.budget,
      status: this.status,
      coverImage: this.coverImage,
      tags: this.tags,
      itineraries: this.itineraries.map(i => i.toJSON()),
      duration: this.getDuration(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
