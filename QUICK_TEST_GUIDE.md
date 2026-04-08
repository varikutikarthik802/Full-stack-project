# QUICK TEST GUIDE - Verify Login Fix

## What Was Fixed
1. ✅ **Redirect Loop Issue** - Users no longer get kicked back to login after successful authentication
2. ✅ **Token Invalidation** - Token validation is now graceful with cached fallback
3. ✅ **Offline Mode** - Fallback login now persists session across refreshes
4. ✅ **Error Logging** - API errors are now logged for debugging

---

## Step-by-Step Test

### Test 1: Basic Login Flow (5 minutes)
```
1. Open http://localhost:5173 (frontend)
2. Click Login
3. Enter test credentials (e.g., student@campus.edu / password)
4. ✅ Should see dashboard load
5. ✅ Should NOT redirect back to login page
6. ✅ Open DevTools (F12) → Console
7. ✅ Should be clean or show warnings, NO red errors
```

**Expected Console Output:**
```
(No errors about /auth/me failing)
(May see: "Token validation timeout - using cached user data" - this is normal)
```

---

### Test 2: Page Refresh Persistence (2 minutes)
```
1. After login, press F5 or Ctrl+R to refresh page
2. ✅ Should immediately see dashboard (fast load)
3. ✅ User should still be logged in
4. ✅ No redirect to login page
5. Refresh multiple times - should always work
```

---

### Test 3: Multi-Tab Test (3 minutes)
```
1. Login in Tab 1
2. Open new tab (Tab 2) with same URL
3. ✅ Tab 2 should load dashboard (shares localStorage)
4. ✅ Both tabs should show user as logged in
5. Logout in Tab 1
6. ✅ Tab 2 should be logged out too (within 5 seconds)
```

---

### Test 4: Network Slowness (3 minutes)
```
1. Open DevTools (F12) → Network tab
2. Set throttling to "Slow 3G"
3. Refresh while logged in
4. ✅ Dashboard should still load (using cached data)
5. ✅ Should NOT timeout and redirect to login
6. Reset throttling back to normal
```

---

### Test 5: Logout & Re-login (2 minutes)
```
1. Load dashboard
2. Click Logout button
3. ✅ Should redirect to login page
4. ✅ localStorage should be cleared (check DevTools → Storage)
5. Login again with credentials
6. ✅ Should work normally
```

---

## Console Debugging

### Open Browser Console
Press `F12` or Right-click → Inspect → Console tab

### Check These Things

**✅ Successful Login Should Show:**
```javascript
// Little to no output (clean console)
// Or possibly:
// "Token validation timeout - using cached user data" (normal warning)
```

**❌ Problems to Watch For:**
```javascript
// Error: "No Authorization header"
// Error: "Token invalid or expired"
// Error: "CORS error"
// Error: "Network request failed"
```

### Check localStorage
```javascript
// In Console, type:
localStorage.getItem('campussphere-token')
// Should return: eyJhbGci... (JWT token)

localStorage.getItem('campussphere-user')
// Should return: {"id":1,"name":"...","email":"...","role":"..."}
```

---

## What to Look For (Red Flags)

| Issue | Solution |
|-------|----------|
| Infinite redirect to login | Check if /auth/me endpoint is working |
| Token not persisting | Check localStorage in DevTools |
| 401 errors in console | Token might be malformed |
| CORS errors | Check backend CORS settings |
| Blank page after login | Check if dashboard component loads |

---

## If Something Goes Wrong

### Clear Everything
```javascript
// In browser console, type:
localStorage.clear()
location.reload()
```

Then try login again.

### Check Backend Logs
Look for errors in backend console or logs:
```
- Login endpoint errors
- /auth/me endpoint errors
- JWT validation failures
- CORS rejections
```

### Verify Config
Check these files:
- Backend: `application.properties` → jwt.secret, jwt.expiration
- Frontend: `src/api.js` → API_BASE URL
- Frontend: `src/context/AuthContext.jsx` → Token handling logic

---

## Expected Behavior After Fix

| Action | Expected Result |
|--------|-----------------|
| Login | ✅ Dashboard loads, no redirect |
| Page Refresh | ✅ Stay logged in with cached data |
| Close & Reopen Tab | ✅ Still logged in |
| Slow Network | ✅ Dashboard loads from cache |
| Backend Offline | ✅ Can use fallback login if available |
| Logout | ✅ Redirected to login, data cleared |
| Invalid Credentials | ✅ Error message shown, stay on login |

---

## Success Indicators

✅ **You know it's fixed when:**
1. After login, you stay on dashboard (not redirected)
2. Page refresh keeps you logged in
3. localStorage shows token and user data
4. Browser console is clean (no red errors)
5. Can navigate between pages without being logged out
6. Logout actually clears localStorage

---

*Test Guide for Login Redirect Loop Fix*
*Last Updated: April 7, 2026*
