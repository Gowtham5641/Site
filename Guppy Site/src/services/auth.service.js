// Authentication service
import { storage, STORAGE_KEYS } from './storage';
import {
    hashPassword,
    verifyPassword,
    generateSessionToken,
    sanitizeInput,
    validateEmail,
    ROLES
} from '../utils/security';

const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

/**
 * Authentication Service
 */
class AuthService {
    /**
     * Register new user
     */
    register(userData) {
        const users = storage.getItem(STORAGE_KEYS.USERS) || [];

        // Sanitize inputs
        const email = sanitizeInput(userData.email).toLowerCase();
        const username = sanitizeInput(userData.username);
        const name = sanitizeInput(userData.name);

        // Validate email
        if (!validateEmail(email)) {
            return { success: false, error: 'Invalid email format' };
        }

        // Check if user exists
        const existingUser = users.find(u => u.email === email || u.username === username);
        if (existingUser) {
            return { success: false, error: 'User already exists' };
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            email,
            username,
            name,
            password: hashPassword(userData.password),
            role: ROLES.CUSTOMER,
            createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        storage.setItem(STORAGE_KEYS.USERS, users);

        return { success: true, user: this.sanitizeUser(newUser) };
    }

    /**
     * Login user
     */
    login(credentials) {
        const users = storage.getItem(STORAGE_KEYS.USERS) || [];
        const identifier = sanitizeInput(credentials.identifier).toLowerCase();

        // Find user by email or username
        const user = users.find(u =>
            u.email === identifier || u.username === identifier
        );

        if (!user) {
            return { success: false, error: 'Invalid credentials' };
        }

        // Verify password
        if (!verifyPassword(credentials.password, user.password)) {
            return { success: false, error: 'Invalid credentials' };
        }

        // Check if user is blocked
        const blockedUsers = storage.getItem('guppy_blocked_users') || [];
        if (blockedUsers.includes(user.email)) {
            return { success: false, error: 'Your account has been blocked. Please contact support.' };
        }

        // Create session
        const session = {
            token: generateSessionToken(),
            userId: user.id,
            role: user.role,
            createdAt: Date.now(),
            expiresAt: Date.now() + SESSION_TIMEOUT,
        };

        storage.setItem(STORAGE_KEYS.SESSION, session);

        return {
            success: true,
            user: this.sanitizeUser(user),
            session
        };
    }

    /**
     * Logout user
     */
    logout() {
        storage.removeItem(STORAGE_KEYS.SESSION);
        storage.removeItem(STORAGE_KEYS.CART);
    }

    /**
     * Get current user
     */
    getCurrentUser() {
        const session = storage.getItem(STORAGE_KEYS.SESSION);

        if (!session) return null;

        // Check session expiry
        if (Date.now() > session.expiresAt) {
            this.logout();
            return null;
        }

        // Extend session
        session.expiresAt = Date.now() + SESSION_TIMEOUT;
        storage.setItem(STORAGE_KEYS.SESSION, session);

        // Get user details
        const users = storage.getItem(STORAGE_KEYS.USERS) || [];
        const user = users.find(u => u.id === session.userId);

        return user ? this.sanitizeUser(user) : null;
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return this.getCurrentUser() !== null;
    }

    /**
     * Check if user is admin
     */
    isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === ROLES.ADMIN;
    }

    /**
     * Update user profile
     */
    updateProfile(userId, updates) {
        const users = storage.getItem(STORAGE_KEYS.USERS) || [];
        const userIndex = users.findIndex(u => u.id === userId);

        if (userIndex === -1) {
            return { success: false, error: 'User not found' };
        }

        // Sanitize updates
        if (updates.name) updates.name = sanitizeInput(updates.name);
        if (updates.phone) updates.phone = sanitizeInput(updates.phone);
        if (updates.address) updates.address = sanitizeInput(updates.address);

        users[userIndex] = { ...users[userIndex], ...updates };
        storage.setItem(STORAGE_KEYS.USERS, users);

        return { success: true, user: this.sanitizeUser(users[userIndex]) };
    }

    /**
     * Change password
     */
    changePassword(userId, oldPassword, newPassword) {
        const users = storage.getItem(STORAGE_KEYS.USERS) || [];
        const userIndex = users.findIndex(u => u.id === userId);

        if (userIndex === -1) {
            return { success: false, error: 'User not found' };
        }

        // Verify old password
        if (!verifyPassword(oldPassword, users[userIndex].password)) {
            return { success: false, error: 'Incorrect password' };
        }

        // Update password
        users[userIndex].password = hashPassword(newPassword);
        storage.setItem(STORAGE_KEYS.USERS, users);

        return { success: true };
    }

    /**
     * Remove sensitive data from user object
     */
    sanitizeUser(user) {
        const { password, ...sanitized } = user;
        return sanitized;
    }
}

export default new AuthService();
