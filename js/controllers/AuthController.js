/**
 * Authentication Controller
 * Handles user login, registration, and session management
 */
class AuthController {
  constructor() {
    this.users = this.loadUsers();
  }

  register(email, name, password) {
    // Check if user already exists
    if (this.users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    // Create new user
    const id = 'user_' + Date.now();
    const user = new User(id, name, email, password);
    this.users.push(user);
    this.saveUsers();

    return { success: true, message: 'Registration successful', user };
  }

  login(email, password) {
    // For testing/demo: Accept any non-empty email and password
    if (!email || !password) {
      return { success: false, message: 'Email and password required' };
    }

    // First try to find existing user
    let user = this.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      // For testing: Auto-create user if not found
      // In production, this would fail with "Invalid credentials"
      console.log('User not found, creating test user:', email);
      const id = 'user_' + Date.now();
      user = new User(id, email.split('@')[0], email, password);
      this.users.push(user);
      this.saveUsers();
    }

    appState.setCurrentUser(user);
    localStorage.setItem('currentUserId', user.id);
    
    return { success: true, message: 'Login successful', user };
  }

  logout() {
    appState.setCurrentUser(null);
    localStorage.removeItem('currentUserId');
    router.navigate('login');
  }

  getCurrentUser() {
    const userId = localStorage.getItem('currentUserId');
    if (userId) {
      const user = this.users.find(u => u.id === userId);
      if (user) {
        appState.setCurrentUser(user);
        return user;
      }
    }
    return null;
  }

  saveUsers() {
    localStorage.setItem('users', JSON.stringify(this.users.map(u => u.toJSON())));
  }

  loadUsers() {
    const stored = localStorage.getItem('users');
    if (!stored) {
      // Initialize with sample users
      const sampleUsers = [
        new User('user_1', 'John Doe', 'john@example.com', 'password123'),
        new User('user_2', 'Jane Smith', 'jane@example.com', 'password123')
      ];
      localStorage.setItem('users', JSON.stringify(sampleUsers.map(u => u.toJSON())));
      return sampleUsers;
    }
    
    return JSON.parse(stored).map(u => 
      new User(u.id, u.name, u.email, u.password, u.profilePicture, u.preferences)
    );
  }

  updateUserProfile(userId, updates) {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      user.updateProfile(updates);
      this.saveUsers();
      appState.setCurrentUser(user);
      return user;
    }
    return null;
  }
}

const authController = new AuthController();
