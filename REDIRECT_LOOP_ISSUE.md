# LOGIN REDIRECT LOOP - ROOT CAUSE & FIX

## 🔴 ROOT CAUSE

The redirect loop happens because:

1. **User successfully logs in** → token stored → redirected to /student or /admin ✅
2. **New page loads** → AuthProvider useEffect runs
3. **GET /auth/me validation fails** → token cleared from localStorage
4. **User becomes null** → ProtectedRoute redirects back to /login ❌
5. **Infinite loop**: Users never stay logged in

## Problem Code (AuthContext.jsx):

```javascript
useEffect(() => {
    const token = localStorage.getItem('campussphere-token');
    if (!token) { setLoading(false); return; }

    api.get('/auth/me')  // <-- THIS CALL FAILS
        .then(({ user: u }) => setUser(u))
        .catch(() => {
            // ON ANY ERROR, CLEAR TOKEN & USER
            localStorage.removeItem('campussphere-token');
            localStorage.removeItem('campussphere-user');
        })
        .finally(() => setLoading(false));
}, []);
```

## Why /auth/me might fail:

1. ❌ Backend returns unexpected response format
2. ❌ CORS issues preventing the request
3. ❌ JWT token not being sent in Authorization header
4. ❌ Backend not recognizing the Bearer token
5. ❌ Backend service temporarily unavailable
6. ❌ Network timeout

## Solution:

Use the cached user data from localStorage instead of invalidating immediately on /auth/me failure.
The token is valid (it was just used to logged in), so we should trust it.
Only clear if token is actually expired or malformed.
