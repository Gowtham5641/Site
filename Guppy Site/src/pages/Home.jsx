// Home Page
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import productService from '../services/product.service';
import { storage } from '../services/storage';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [sections, setSections] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = () => {
            setFeaturedProducts(productService.getFeaturedProducts());
            setSections(storage.getItem('guppy_sections') || []);
        };

        loadData();

        const handleStorageChange = (e) => {
            if (e.detail?.key && (e.detail.key.includes('guppy_'))) {
                loadData();
            }
        };

        window.addEventListener('guppy-storage-change', handleStorageChange);
        return () => window.removeEventListener('guppy-storage-change', handleStorageChange);
    }, []);

    const handleSectionClick = (sectionId) => {
        navigate('/shop', { state: { sectionId } });
    };

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Welcome to <span className="gradient-text">Guppy Paradise</span>
                    </h1>
                    <p className="hero-subtitle">
                        Discover premium, healthy, and vibrant guppies for your aquarium
                    </p>
                    <Link to="/shop" className="hero-cta">
                        Browse Collection
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
                <div className="hero-decoration">
                    <div className="bubble bubble-1"></div>
                    <div className="bubble bubble-2"></div>
                    <div className="bubble bubble-3"></div>
                </div>
            </section>

            {/* Shop By Category (Sections) */}
            <section className="categories-section">
                <div className="container">
                    <h2 className="section-title">Shop by Category</h2>
                    <div className="sections-grid">
                        {sections.map(section => (
                            <div
                                key={section.id}
                                className="section-card"
                                onClick={() => handleSectionClick(section.id)}
                            >
                                <div className="section-content">
                                    <h3>{section.name}</h3>
                                    <span className="btn-link">Explore &rarr;</span>
                                </div>
                                <div className="section-bg"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Premium Quality</h3>
                            <p>Only the healthiest and most vibrant guppies</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🚚</div>
                            <h3>Safe Delivery</h3>
                            <p>Carefully packaged and delivered to your door</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💚</div>
                            <h3>Health Guarantee</h3>
                            <p>30-day health guarantee on all fish</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📞</div>
                            <h3>Expert Support</h3>
                            <p>Professional care advice and support</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section">
                <div className="container">
                    <h2 className="section-title">Featured Guppies</h2>
                    <p className="section-subtitle">Handpicked selection of our finest varieties</p>

                    <div className="products-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="section-cta">
                        <Link to="/shop" className="btn-secondary">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>

            {/* Info Section */}
            <section className="info-section">
                <div className="container">
                    <div className="info-grid">
                        <div className="info-content">
                            <h2>Why Choose Our Guppies?</h2>
                            <p>
                                At Guppy Paradise, we take pride in breeding and raising the highest quality
                                guppies. Each fish is carefully selected for its vibrant colors, healthy fins,
                                and active behavior.
                            </p>
                            <ul className="info-list">
                                <li>✓ Bred in optimal conditions</li>
                                <li>✓ Disease-free guarantee</li>
                                <li>✓ Stunning color variations</li>
                                <li>✓ Hardy and easy to care for</li>
                                <li>✓ Perfect for beginners and experts</li>
                            </ul>
                            <Link to="/about" className="btn-outline">Learn More</Link>
                        </div>
                        <div className="info-image">
                            <div className="image-placeholder">
                                <span className="placeholder-icon">🐠</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter-section" style={{ padding: '4rem 0', background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Join the School 🐠</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                        Subscribe to get latest updates, new arrivals, and expert guppy care tips.
                    </p>
                    <form style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', gap: '0.5rem' }} onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{ flex: 1, padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg)' }}
                            required
                        />
                        <button type="submit" className="btn-primary">Subscribe</button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Home;
