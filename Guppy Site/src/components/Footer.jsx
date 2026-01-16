// Footer Component
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { storage } from '../services/storage';

const Footer = () => {
    const [content, setContent] = useState(null);

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data) setContent(data);
    }, []);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>{content?.siteTitle || 'Guppy Paradise'}</h3>
                        <p>Premium quality guppies for your aquarium. Healthy, vibrant, and beautiful fish delivered to your door.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/shop">Shop</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Customer Service</h4>
                        <ul>
                            {/* <li><Link to="/shipping">Shipping Info</Link></li> */}
                            <li><Link to="/policies">Return Policy</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/care-guide">Guppy Care Guide</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <ul>
                            <li>📧 {content?.contactEmail || 'support@guppyparadise.in'}</li>
                            <li>📱 {content?.contactPhone || '+91 63740 25998'}</li>
                            <li>📍 {content?.contactAddress || 'Chennai, Tamil Nadu'}</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} {content?.siteTitle || 'Guppy Paradise'}. All rights reserved.</p>
                    <div className="footer-links">
                        <Link to="/policies">Privacy Policy</Link>
                        <Link to="/policies">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
