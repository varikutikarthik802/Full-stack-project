import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const DEFAULT_USERS = {
    'arjun@campus.edu': { id: 1, name: 'Arjun Mehta', email: 'arjun@campus.edu', password: 'campus123', role: 'student', avatar: '🎓', department: 'Computer Science' },
    'priya@campus.edu': { id: 2, name: 'Dr. Priya Sharma', email: 'priya@campus.edu', password: 'admin123', role: 'admin', avatar: '👩‍💼', department: 'Administration' },
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('campussphere-user');
        return saved ? JSON.parse(saved) : null;
    });

    const [registeredUsers, setRegisteredUsers] = useState(() => {
        const saved = localStorage.getItem('campussphere-registered-users');
        return saved ? JSON.parse(saved) : DEFAULT_USERS;
    });

    const saveRegisteredUsers = (users) => {
        setRegisteredUsers(users);
        localStorage.setItem('campussphere-registered-users', JSON.stringify(users));
    };

    const login = (email, password) => {
        const normalizedEmail = email.toLowerCase().trim();
        const found = registeredUsers[normalizedEmail];
        if (!found) return { success: false, error: 'No account found with this email.' };
        if (found.password !== password) return { success: false, error: 'Incorrect password. Please try again.' };
        const { password: _, ...safeUser } = found;
        setUser(safeUser);
        localStorage.setItem('campussphere-user', JSON.stringify(safeUser));
        return { success: true, user: safeUser };
    };

    const register = (name, email, password, role, department) => {
        const normalizedEmail = email.toLowerCase().trim();
        if (registeredUsers[normalizedEmail]) {
            return { success: false, error: 'An account with this email already exists.' };
        }
        const newUser = {
            id: Date.now(),
            name,
            email: normalizedEmail,
            password,
            role,
            avatar: role === 'admin' ? '👩‍💼' : '🎓',
            department,
        };
        const updated = { ...registeredUsers, [normalizedEmail]: newUser };
        saveRegisteredUsers(updated);
        return { success: true };
    };

    const resetPassword = (email, newPassword) => {
        const normalizedEmail = email.toLowerCase().trim();
        const found = registeredUsers[normalizedEmail];
        if (!found) return { success: false, error: 'No account found with this email.' };
        const updated = { ...registeredUsers, [normalizedEmail]: { ...found, password: newPassword } };
        saveRegisteredUsers(updated);
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('campussphere-user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, resetPassword, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
