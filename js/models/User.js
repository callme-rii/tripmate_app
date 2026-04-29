/**
 * User Model
 * Represents a user with authentication and profile information
 */
class User {
  constructor(id, name, email, password, profilePicture = null, preferences = {}) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password; // Note: In production, use hashing
    this.profilePicture = profilePicture;
    this.createdAt = new Date();
    this.preferences = {
      theme: 'light',
      notifications: true,
      currency: 'USD',
      ...preferences
    };
  }

  updateProfile(data) {
    if (data.name) this.name = data.name;
    if (data.email) this.email = data.email;
    if (data.profilePicture) this.profilePicture = data.profilePicture;
    if (data.preferences) this.preferences = { ...this.preferences, ...data.preferences };
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      profilePicture: this.profilePicture,
      preferences: this.preferences,
      createdAt: this.createdAt
    };
  }
}
