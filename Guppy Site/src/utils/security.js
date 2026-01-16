// Security utilities for the Guppy Store
// Provides password hashing, input sanitization, CSRF protection, and session management

/**
 * Simple hash function (simulated bcrypt for frontend)
 * In production, actual hashing should be done server-side
 */
export const hashPassword = (password) => {
    let hash = 0;
    const salt = 'guppy_secure_salt_2024';
    const combined = password + salt;

    for (let i = 0; i < combined.length; i++) {
        const char = combined.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }

    return `$2a$10$${Math.abs(hash).toString(36)}`;
};

/**
 * Verify password against hash
 */
export const verifyPassword = (password, hash) => {
    return hashPassword(password) === hash;
};

/**
 * Sanitize user input to prevent XSS attacks
 */
export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;

    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;',
    };

    return input.replace(/[&<>"'/]/g, (char) => map[char]);
};

/**
 * Validate email format
 */
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

/**
 * Validate phone number (simple format)
 */
export const validatePhone = (phone) => {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone);
};

/**
 * Validate password strength
 * Returns { valid: boolean, message: string }
 */
export const validatePasswordStrength = (password) => {
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Password must contain lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain a number' };
    }
    if (!/[!@#$%^&*]/.test(password)) {
        return { valid: false, message: 'Password must contain special character (!@#$%^&*)' };
    }
    return { valid: true, message: 'Password is strong' };
};

/**
 * Generate CSRF token
 */
export const generateCSRFToken = () => {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

/**
 * Generate session token
 */
export const generateSessionToken = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2);
    return `${timestamp}.${random}`;
};

/**
 * Validate credit card number using Luhn algorithm
 */
export const validateCreditCard = (cardNumber) => {
    const digits = cardNumber.replace(/\s/g, '');

    if (!/^\d{13,19}$/.test(digits)) {
        return false;
    }

    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits[i]);

        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        isEven = !isEven;
    }

    return sum % 10 === 0;
};

/**
 * Validate CVV
 */
export const validateCVV = (cvv) => {
    return /^\d{3,4}$/.test(cvv);
};

/**
 * Validate card expiry
 */
export const validateCardExpiry = (month, year) => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    const expMonth = parseInt(month);
    const expYear = parseInt(year);

    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;

    return expMonth >= 1 && expMonth <= 12;
};

/**
 * Encrypt data for storage (simple XOR cipher)
 * In production, use proper encryption libraries
 */
export const encryptData = (data) => {
    const key = 'guppy_encryption_key_2024';
    const jsonStr = JSON.stringify(data);
    let encrypted = '';

    for (let i = 0; i < jsonStr.length; i++) {
        const charCode = jsonStr.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        encrypted += String.fromCharCode(charCode);
    }

    return btoa(encrypted);
};

/**
 * Decrypt data from storage
 */
export const decryptData = (encrypted) => {
    try {
        const key = 'guppy_encryption_key_2024';
        const decoded = atob(encrypted);
        let decrypted = '';

        for (let i = 0; i < decoded.length; i++) {
            const charCode = decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length);
            decrypted += String.fromCharCode(charCode);
        }

        return JSON.parse(decrypted);
    } catch (error) {
        console.error('Decryption failed:', error);
        return null;
    }
};

/**
 * Role-based access control
 */
export const ROLES = {
    ADMIN: 'admin',
    CUSTOMER: 'customer',
};

export const hasRole = (user, role) => {
    return user && user.role === role;
};

export const isAdmin = (user) => {
    return hasRole(user, ROLES.ADMIN);
};
