import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { SILProvider } from './context/SILContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ThemeProvider>
            <AuthProvider>
                <SILProvider>
                    <App />
                </SILProvider>
            </AuthProvider>
        </ThemeProvider>
    </React.StrictMode>
);
