# 🐛 Debugging Checklist

Use this quick checklist when something isn't working.

## ✅ Pre-Flight Checklist

Before debugging, try these quick fixes first:

- [ ] **Hard Refresh**: Press `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- [ ] **Clear Cache**: F12 → Application → Clear storage → Refresh
- [ ] **Restart Live Server**: Stop and click "Open with Live Server" again
- [ ] **Check URL**: Should be `http://localhost:5500` (not `5500/index.html`)
- [ ] **Console**: Open F12 → Console tab → Check for red error messages

---

## 🔍 Issue: Page Won't Load

**Symptoms**: Blank page, "Loading..." forever, or error message

**Debugging Steps**:
1. Open DevTools: **F12**
2. Go to **Network** tab
3. Refresh page (F5)
4. Look for failed requests (red lines)
5. Check **Console** tab for errors
6. Common causes:
   - Views folder doesn't exist
   - HTML file name has typo (case-sensitive)
   - Live Server not serving from right directory

**Quick Fix**:
```javascript
// In Console, check what's being loaded
router.currentPage
router.routes

// Manually navigate
router.navigate('login')
```

---

## 🎨 Issue: CSS Not Showing (No Colors)

**Symptoms**: Only plain HTML, no styled buttons/cards

**Debugging Steps**:
1. **Hard refresh**: `Ctrl+Shift+R`
2. Open F12 → **Network** tab
3. Look for `css/styles.css` request
4. Check if it has green 200 status
5. If not found (404), check file exists at `tripmate_app/css/styles.css`
6. Tailwind CSS from CDN might not be loading

**Quick Fix**:
```javascript
// Check if Tailwind loaded
console.log(tailwind)

// Force reload styles
const link = document.querySelector('link[href*="styles.css"]');
console.log(link)
```

---

## 🔐 Issue: Login Not Working

**Symptoms**: Login button doesn't work, or stays on login page

**Debugging Steps**:
1. Check **Console** for errors (F12)
2. Try simple email/password: `test@test.com` / `test`
3. Open **Network** tab → submit form → check requests
4. Check if there are JavaScript errors

**Quick Fix**:
```javascript
// Manually log in from console
const result = authController.login('test@test.com', 'test');
console.log(result);

// Check if user was set
console.log(appState.getCurrentUser())

// Navigate to home
router.navigate('home')
```

---

## 🔗 Issue: Links/Navigation Not Working

**Symptoms**: Clicking buttons doesn't navigate, or shows error page

**Debugging Steps**:
1. **Console** (F12) → check logs
2. Look for error: `"Route home not found"`
3. Check Network tab for 404 on view requests
4. Verify view files exist: `views/home-dashboard.html`, etc.
5. Check file names are exact (case-sensitive)

**Quick Fix**:
```javascript
// Check available routes
console.log(Object.keys(router.routes))

// Try navigating manually
router.navigate('home')

// Check current page
console.log(router.currentPage)
```

---

## ⚙️ Issue: Buttons Don't Respond

**Symptoms**: Click buttons but nothing happens

**Debugging Steps**:
1. Open **Console** (F12)
2. Look for JavaScript errors (red text)
3. Check if scripts loaded: **Network** tab
4. All `.js` files should have 200 status
5. Try clicking in Console:
```javascript
document.getElementById('create-trip-btn').click()
```

---

## 💾 Issue: Data Not Saving/Loading

**Symptoms**: Create trip but it disappears after refresh

**Debugging Steps**:
1. Open F12 → **Application** → **Local Storage**
2. Check if `trips` key exists
3. Should see JSON data inside
4. If empty, data isn't saving

**Quick Fix**:
```javascript
// Check what's in localStorage
console.log(localStorage.getItem('trips'))

// Save manually
tripController.saveTripsToStorage()

// View all trips
console.log(tripController.getTripsForCurrentUser())

// Clear and reload
localStorage.clear(); location.reload();
```

---

## 📊 Issue: Data Lost After Refresh

**Symptoms**: Everything resets after page refresh

**Debugging Steps**:
1. Create a trip
2. Open F12 → **Application** → **Local Storage**
3. Refresh page
4. Check if `trips` key still exists
5. If gone, clearing might be happening

**Quick Fix**:
```javascript
// Don't clear localStorage!
// Instead, load it:
appState.loadFromLocalStorage()

// Check what loaded
console.log(tripController.getTripsForCurrentUser())
```

---

## 🚀 Complete Debug Flow

Follow this step-by-step to debug any issue:

1. **Open DevTools**: F12
2. **Check Console**:
   - Red errors = stop and fix
   - Yellow warnings = usually okay
   - Look for "✓ View loaded" messages
3. **Check Network**:
   - All files should have 200 status
   - Look for 404s (missing files)
4. **Check Application**:
   - Local Storage → verify data persists
5. **Try commands in Console**:
   ```javascript
   // System status
   console.log('User:', appState.getCurrentUser())
   console.log('Trips:', tripController.getTripsForCurrentUser())
   console.log('Current page:', router.currentPage)
   console.log('Route:', router.routes[router.currentPage])
   
   // Try manual operations
   router.navigate('home')
   const trip = tripController.createTrip('Test', 'City', '2024-01-01', '2024-01-05')
   console.log('Trip created:', trip)
   ```

---

## 🆘 Still Not Working?

**Check these files in order:**
1. [QUICK_FIX_SUMMARY.md](./QUICK_FIX_SUMMARY.md) - What was fixed
2. [LIVE_SERVER_SETUP.md](./LIVE_SERVER_SETUP.md) - Complete setup guide
3. [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) - Technical details

---

## 📋 Common Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| `Failed to load views/login.html` | File not found or wrong path | Check file exists in `views/` folder |
| `Route home not found` | Typo in navigate() call | Check route name in Router.js |
| `Cannot read property of undefined` | Module not loaded | Check script tag in index.html |
| `cors error` | Cross-origin issue | Not applicable with Live Server |
| `localStorage is full` | Too much data | Clear: `localStorage.clear()` |

---

## 🎯 Test Checklist

Before concluding debugging, test these:

- [ ] Can open index.html with Live Server
- [ ] Browser shows colored interface (CSS working)
- [ ] Can type in login form
- [ ] Login with any email/password works
- [ ] Redirects to home dashboard
- [ ] Can click "Create New Trip" button
- [ ] Can add activities to trip
- [ ] Can navigate between pages using sidebar
- [ ] Data persists after page refresh
- [ ] No red errors in console

If all pass ✅, app is working correctly!

---

## 💡 Pro Tips

- **Keep Console Open**: F12 as you click around - watch logs
- **Hard Refresh Often**: CSS/JS changes need hard refresh
- **Never click "Clear Storage"**: Unless you want to start fresh
- **Use Console Commands**: Faster than clicking UI for testing
- **Check Network Tab**: See exactly which files load
- **Search "Error"**: In Console, search for problems

---

**Happy debugging!** 🐛→✅
