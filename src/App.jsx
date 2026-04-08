import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Activities from './pages/Activities';
import SILPage from './pages/SILPage';
import ManageEvents from './pages/ManageEvents';
import SILConfig from './pages/SILConfig';

function ProtectedRoute({ children, role }) {
    const { user, isAuthenticated } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (role && user?.role !== role) return <Navigate to="/" replace />;
    return children;
}

function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-500 overflow-x-hidden">
            <Sidebar />
            <div className="lg:pl-72 flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-1 p-4 sm:p-8 pt-24 max-w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Student routes */}
                <Route
                    path="/student"
                    element={
                        <ProtectedRoute role="student">
                            <DashboardLayout><StudentDashboard /></DashboardLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/activities"
                    element={
                        <ProtectedRoute role="student">
                            <DashboardLayout><Activities /></DashboardLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/sil"
                    element={
                        <ProtectedRoute role="student">
                            <DashboardLayout><SILPage /></DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                {/* Admin routes */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="admin">
                            <DashboardLayout><AdminDashboard /></DashboardLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/events"
                    element={
                        <ProtectedRoute role="admin">
                            <DashboardLayout><ManageEvents /></DashboardLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/sil-config"
                    element={
                        <ProtectedRoute role="admin">
                            <DashboardLayout><SILConfig /></DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}
