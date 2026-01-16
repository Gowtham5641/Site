// About Page
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

const About = () => {
    const [content, setContent] = useState('');

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data && data.aboutText) {
            setContent(data.aboutText);
        }
    }, []);

    return (
        <div className="about-page">
            <div className="hero" style={{ padding: '4rem 0' }}>
                <div className="container">
                    <h1 className="hero-title" style={{ fontSize: '3rem', textAlign: 'center' }}>
                        About <span className="gradient-text">Us</span>
                    </h1>
                </div>
            </div>

            <div className="container" style={{ padding: '2rem 0' }}>
                <div className="info-grid">
                    <div className="info-content">
                        <h2>Our Story</h2>
                        <div style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)', whiteSpace: 'pre-line' }}>
                            {content || "Loading about content..."}
                        </div>
                    </div>
                    <div className="info-image">
                        <div className="image-placeholder" style={{ background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-surface))' }}>
                            <span style={{ fontSize: '5rem' }}>🏢</span>
                        </div>
                    </div>
                </div>

                <div className="features-grid" style={{ marginTop: '4rem' }}>
                    <div className="feature-card">
                        <div className="feature-icon">🧬</div>
                        <h3>Superior Genetics</h3>
                        <p>Line-bred for generations to ensure consistent, high-quality traits.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">💧</div>
                        <h3>Pristine Water</h3>
                        <p>Raised in optimized water conditions for maximum health and vitality.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🌍</div>
                        <h3>Sustainable</h3>
                        <p>Eco-friendly breeding practices that respect our aquatic environment.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
