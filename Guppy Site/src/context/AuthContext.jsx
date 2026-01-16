// Authentication Context Provider
import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing session
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        setLoading(false);

        // Set up session timeout check
        const interval = setInterval(() => {
            const currentUser = authService.getCurrentUser();
            if (!currentUser && user) {
                setUser(null);
                alert('Your session has expired. Please login again.');
            }
        }, 60000); // Check every minute

        return () => clearInterval(interval);
    }, []);

    const login = async (credentials) => {
        const result = authService.login(credentials);
        if (result.success) {
            setUser(result.user);
        }
        return result;
    };

    const register = async (userData) => {
        const result = authService.register(userData);
        if (result.success) {
            // Auto login after registration
            const loginResult = authService.login({
                identifier: userData.email,
                password: userData.password,
            });
            if (loginResult.success) {
                setUser(loginResult.user);
            }
        }
        return result;
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };

    const updateProfile = (updates) => {
        if (!user) return { success: false, error: 'Not authenticated' };
        const result = authService.updateProfile(user.id, updates);
        if (result.success) {
            setUser(result.user);
        }
        return result;
    };

    const isAdmin = () => {
        return user && user.role === 'admin';
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        isAdmin,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
