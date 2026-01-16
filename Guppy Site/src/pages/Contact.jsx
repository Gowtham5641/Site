// Contact Page
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

const Contact = () => {
    const [contactInfo, setContactInfo] = useState({
        email: '',
        phone: '',
        address: ''
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data) {
            setContactInfo({
                email: data.contactEmail,
                phone: data.contactPhone,
                address: data.contactAddress
            });
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setTimeout(() => {
            setSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1000);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="contact-page">
            <div className="hero" style={{ padding: '4rem 0' }}>
                <div className="container">
                    <h1 className="hero-title" style={{ fontSize: '3rem', textAlign: 'center' }}>
                        Contact <span className="gradient-text">Us</span>
                    </h1>
                    <p className="hero-subtitle" style={{ textAlign: 'center' }}>
                        Have questions? We're here to help!
                    </p>
                </div>
            </div>

            <div className="container" style={{ padding: '2rem 0 4rem' }}>
                <div className="checkout-layout">
                    {/* Contact Info */}
                    <div className="contact-info">
                        <div className="feature-card" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                            <h3>📍 Visit Us</h3>
                            <p style={{ whiteSpace: 'pre-line' }}>{contactInfo.address || 'Loading...'}</p>
                        </div>
                        <div className="feature-card" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                            <h3>📞 Call Us</h3>
                            <p>{contactInfo.phone || 'Loading...'}<br />Mon-Fri: 9am - 6pm IST</p>
                        </div>
                        <div className="feature-card" style={{ textAlign: 'left' }}>
                            <h3>✉️ Email Us</h3>
                            <p>{contactInfo.email || 'Loading...'}</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="auth-card">
                        {submitted ? (
                            <div className="confirmation-notice" style={{ textAlign: 'center' }}>
                                <div className="success-icon" style={{ width: '60px', height: '60px', fontSize: '2rem', margin: '0 auto 1rem' }}>✓</div>
                                <h3>Message Sent!</h3>
                                <p>Thank you for reaching out. We'll get back to you shortly.</p>
                                <button onClick={() => setSubmitted(false)} className="btn-primary" style={{ marginTop: '1rem' }}>Send Another</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="auth-form">
                                <h2>Send a Message</h2>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Subject</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="filter-select"
                                    >
                                        <option value="">Select a subject...</option>
                                        <option value="order">Order Inquiry</option>
                                        <option value="product">Product Question</option>
                                        <option value="shipping">Shipping & Delivery</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        placeholder="How can we help you?"
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn-primary">Send Message</button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
