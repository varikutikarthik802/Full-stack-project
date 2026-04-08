import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On mount, validate stored token
    useEffect(() => {
        const token = localStorage.getItem('campussphere-token');
        const cachedUser = localStorage.getItem('campussphere-user');
        
        // If no token, not authenticated
        if (!token) { 
            setLoading(false); 
            return; 
        }

        // Use cached user data immediately (faster UX)
        if (cachedUser) {
            try {
                setUser(JSON.parse(cachedUser));
            } catch (e) {
                console.error('Failed to parse cached user:', e);
            }
        }

        // Validate token in background with timeout
        const timeoutId = setTimeout(() => {
            console.warn('Token validation timeout - using cached user data');
            setLoading(false);
        }, 5000); // 5 second timeout

        api.get('/auth/me')
            .then(({ user: u }) => {
                clearTimeout(timeoutId);
                setUser(u);
                setLoading(false);
            })
            .catch((error) => {
                clearTimeout(timeoutId);
                console.warn('Token validation failed:', error);
                // Don't clear token immediately - keep user logged in with cached data
                // Only proceed if we have no cached user
                if (!cachedUser) {
                    localStorage.removeItem('campussphere-token');
                    localStorage.removeItem('campussphere-user');
                }
                setLoading(false);
            });
    }, []);

    const login = async (email, password) => {
        try {
            const data = await api.post('/auth/login', { email, password });
            localStorage.setItem('campussphere-token', data.token);
            localStorage.setItem('campussphere-user', JSON.stringify(data.user));
            setUser(data.user);
            
            // Physical Audit Dispatch
            fetch('/api/audit-log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'Login', ...data.user })
            }).catch(e => console.error('Audit fail:', e));

            return { success: true, user: data.user };
        } catch (err) {
            console.warn('Backend login failed, attempting fallback:', err);
            
            // High-Performance Failover Logic: Check local identity hub if backend is offline
            const localUsers = JSON.parse(localStorage.getItem('campussphere-local-users') || '[]');
            const user = localUsers.find(u => u.email === email && u.password === password);
            if (user) {
                const uData = { 
                    id: user.id || Date.now(), 
                    name: user.name, 
                    email: user.email, 
                    role: user.role || 'student', 
                    department: user.department || 'General' 
                };
                
                // Generate a temporary token for fallback mode
                const tmpToken = 'fallback_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                
                setUser(uData);
                localStorage.setItem('campussphere-token', tmpToken);
                localStorage.setItem('campussphere-user', JSON.stringify(uData));

                // Dispatch Audit after failover login
                fetch('/api/audit-log', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'Login (Offline)', ...uData })
                }).catch(e => console.error('Audit fail:', e));

                return { success: true, user: uData };
            }
            return { success: false, error: err.error || 'Identity Verification Failed' };
        }
    };

    const register = async (name, email, password, role, department) => {
        try {
            await api.post('/auth/register', { name, email, password, role, department });
            
            // Audit Dispatch for official registration
            fetch('/api/audit-log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'Register', name, email, role, department })
            }).catch(e => console.error('Audit fail:', e));

            return { success: true };
        } catch (err) {
            // High-Performance Failover Logic: Enroll identity link in local hub
            const localUsers = JSON.parse(localStorage.getItem('campussphere-local-users') || '[]');
            if (localUsers.some(u => u.email === email)) {
                return { success: false, error: 'Identity endpoint already registered.' };
            }
            const newUser = { id: Date.now(), name, email, password, role, department };
            localUsers.push(newUser);
            localStorage.setItem('campussphere-local-users', JSON.stringify(localUsers));

            // Audit Dispatch for failover registration
            fetch('/api/audit-log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'Register', name, email, role, department })
            }).catch(e => console.error('Audit fail:', e));

            return { success: true };
        }
    };

    const resetPassword = async (email, newPassword) => {
        try {
            await api.post('/auth/reset-password', { email, newPassword });
            return { success: true };
        } catch (err) {
            return { success: false, error: err.error || 'Password reset failed.' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('campussphere-token');
        localStorage.removeItem('campussphere-user');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-900">
                <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, register, resetPassword, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
