/**
 * Itinerary Model
 * Represents a day in a trip with scheduled activities
 */
class Itinerary {
  constructor(id, tripId, day, date, title = '') {
    this.id = id;
    this.tripId = tripId;
    this.day = day; // Day number (1, 2, 3...)
    this.date = new Date(date);
    this.title = title;
    this.activities = []; // Array of Activity objects
    this.notes = '';
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  addActivity(activity) {
    this.activities.push(activity);
    this.updateActivityOrder();
    this.updatedAt = new Date();
  }

  removeActivity(activityId) {
    this.activities = this.activities.filter(a => a.id !== activityId);
    this.updateActivityOrder();
    this.updatedAt = new Date();
  }

  updateActivityOrder() {
    this.activities.sort((a, b) => {
      const timeA = a.startTime ? new Date(`1970-01-01 ${a.startTime}`).getTime() : 0;
      const timeB = b.startTime ? new Date(`1970-01-01 ${b.startTime}`).getTime() : 0;
      return timeA - timeB;
    });
  }

  getTotalCost() {
    return this.activities.reduce((total, activity) => total + (activity.cost || 0), 0);
  }

  getDayLabel() {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return `Day ${this.day} - ${daysOfWeek[this.date.getDay()]}`;
  }

  toJSON() {
    return {
      id: this.id,
      tripId: this.tripId,
      day: this.day,
      date: this.date,
      title: this.title,
      activities: this.activities.map(a => a.toJSON()),
      notes: this.notes,
      totalCost: this.getTotalCost(),
      dayLabel: this.getDayLabel(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
