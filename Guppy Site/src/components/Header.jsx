// Header Component
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { storage } from '../services/storage';

const Header = () => {
    const { user, logout, isAdmin } = useAuth();
    const { getCartCount } = useCart();
    const navigate = useNavigate();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [siteTitle, setSiteTitle] = useState('Guppy Paradise');

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data && data.siteTitle) {
            setSiteTitle(data.siteTitle);
        }

        // Listen for content updates
        const handleStorageChange = (e) => {
            if (e.detail.key === 'guppy_content' && e.detail.value?.siteTitle) {
                setSiteTitle(e.detail.value.siteTitle);
            }
        };

        window.addEventListener('guppy-storage-change', handleStorageChange);
        return () => window.removeEventListener('guppy-storage-change', handleStorageChange);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <Link to="/" className="logo">
                        <span className="logo-icon">🐠</span>
                        <span className="logo-text">{siteTitle}</span>
                    </Link>

                    <nav className="nav">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/shop" className="nav-link">Shop</Link>
                        <Link to="/about" className="nav-link">About</Link>
                        <Link to="/contact" className="nav-link">Contact</Link>
                        {user && !isAdmin() && (
                            <Link to="/orders" className="nav-link">My Orders</Link>
                        )}
                        {isAdmin() && (
                            <Link to="/admin" className="nav-link admin-link">Admin Panel</Link>
                        )}
                    </nav>

                    <div className="header-actions">
                        {!isAdmin() && (
                            <Link to="/cart" className="cart-button">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                                {getCartCount() > 0 && (
                                    <span className="cart-badge">{getCartCount()}</span>
                                )}
                            </Link>
                        )}

                        {user ? (
                            <div className="user-menu">
                                <button
                                    className="user-button"
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    <span>{user.name || user.username}</span>
                                </button>
                                {showUserMenu && (
                                    <div className="user-dropdown">
                                        <div className="user-info">
                                            <p className="user-name">{user.name}</p>
                                            <p className="user-email">{user.email}</p>
                                        </div>
                                        <div className="user-actions">
                                            <button onClick={handleLogout} className="logout-button">
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="login-button">Login</Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
