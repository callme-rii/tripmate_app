# TripMate - Live Server Setup Guide

## Using Live Server with VS Code

### Installation
1. Open VS Code Extensions (Ctrl+Shift+X / Cmd+Shift+X)
2. Search for "Live Server"
3. Install by Ritwick Dey (most popular)
4. Reload VS Code

### Quick Start
1. Right-click on `index.html`
2. Select "Open with Live Server"
3. Your browser will open automatically at `http://localhost:5500`

### Configuration
A `.vscode/settings.json` file has been created with optimal settings:
- Port: 5500
- Full reload enabled
- Wait time: 100ms

### Troubleshooting

#### 1. CSS Not Loading
**Problem**: Custom styles don't appear
**Solutions**:
- Do a **hard refresh**: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Clear browser cache: `Ctrl+Shift+Delete` (F12 → Application → Clear storage)
- Check browser console (F12) for any errors
- Verify `css/styles.css` file exists
- Make sure Live Server is actually serving from the project root

#### 2. Pages Not Loading (404 Errors)
**Problem**: Clicking links shows error page
**Solutions**:
- Make sure you're opening from the `tripmate_app` folder
- Don't open `index.html` directly - use "Open with Live Server"
- Check browser console (F12) for the exact URL it's trying to fetch
- All view files must exist: `views/login.html`, `views/home-dashboard.html`, etc.

#### 3. JavaScript Not Running
**Problem**: App doesn't respond to clicks
**Solutions**:
- Check F12 Console for JavaScript errors (red text)
- Make sure all script files loaded (F12 → Network tab)
- Try a full page reload (Ctrl+F5)
- Check that Live Server is actually running (icon in status bar at bottom)

#### 4. Infinite Loading Screen
**Problem**: Shows "Loading..." forever
**Solutions**:
- Open F12 Console and look for fetch errors
- Check that `views/` folder exists with HTML files
- Verify file names are exact (case-sensitive on Mac/Linux)
- Try: `localStorage.clear(); location.reload();`

### Debugging Tips

#### 1. Check Network Requests (F12 → Network)
- Verify `css/styles.css` returns 200 status
- Check that view HTML files load successfully
- Look for any 404 errors

#### 2. Check Console (F12 → Console)
```javascript
// View app state
appState.getTrips()

// View current user
appState.getCurrentUser()

// View all localStorage data
localStorage

// Clear all data (for fresh start)
localStorage.clear(); location.reload();

// View routes
router.routes
```

#### 3. Enable All Logging
The app logs to console. Watch for messages like:
- `🚀 TripMate App Initializing...`
- `✓ App container found`
- `✓ User logged in: John`
- `✓ View loaded: home-dashboard`

### Advanced Setup

#### Custom Port
If port 5500 is busy:
1. Open `.vscode/settings.json`
2. Change `"liveServer.settings.port": 5500` to another port (e.g., 5501)
3. Restart Live Server

#### Disable Live Reload
If changes cause issues:
1. Open `.vscode/settings.json`
2. Change `"liveServer.settings.fullReload": true` to `false`
3. Manually refresh (F5) when needed

### Project Structure for Live Server

```
tripmate_app/
├── index.html           ← Serve from here
├── views/               ← Views loaded via fetch
├── js/                  ← Scripts included in index.html
├── css/                 ← Stylesheets
├── data/                ← Sample data
└── .vscode/settings.json ← Live Server config
```

**Important**: Live Server must serve from `tripmate_app/` folder, not from parent directory!

### Testing Workflow

1. **Open Live Server** on index.html
2. **Open DevTools**: Press F12
3. **Switch to Console** tab
4. **Watch for logs** as you interact with the app
5. **Check Network** tab if pages don't load
6. **Manual test**: Create trip → Add activity → View itinerary

### Login Without Demo Credentials

The app is now configured to **auto-create users**. Just enter:
- Any email (e.g., `test@example.com`)
- Any password (e.g., `test123`)

It will automatically create and log in the user!

### Performance Tips

1. **Hard Refresh**: `Ctrl+Shift+R` before testing new code
2. **Clear Cache**: F12 → Application → Clear storage
3. **Close Unused Tabs**: Reduces server load
4. **Close DevTools**: When not debugging (F12 to toggle)

### Using Sample Data

To load sample trips and activities:

1. Open DevTools Console (F12)
2. Type: `loadSeedData()`
3. Refresh the page
4. You'll see sample trip with activities

Or uncomment in `js/app.js`:
```javascript
// Uncomment line that says:
// loadSeedData();
```

### Common Commands in Console

```javascript
// View all trips
console.log(tripController.getTripsForCurrentUser())

// View all saved places
console.log(savedPlaceController.getSavedPlacesForCurrentUser())

// Check current logged-in user
console.log(appState.getCurrentUser())

// Force a view reload
router.navigate('home')

// Save data manually
appState.saveToLocalStorage()

// Load data manually
appState.loadFromLocalStorage()

// Clear everything and start fresh
localStorage.clear(); location.reload();
```

### Quick Checklist

- [ ] Live Server installed and running
- [ ] Page opens at localhost:5500
- [ ] CSS is visible (colored buttons, not plain)
- [ ] Can type in login form
- [ ] Login with any email/password works
- [ ] Redirects to home dashboard
- [ ] Can click "Create New Trip"
- [ ] Can add activities
- [ ] No red errors in console

If any checkbox fails, check the Troubleshooting section above!

---

**Happy developing!** 🚀

For more info on Live Server: https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer
