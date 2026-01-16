// Product Detail Page
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productService from '../services/product.service';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const loadProduct = () => {
            const foundProduct = productService.getProductById(id);
            if (!foundProduct) {
                navigate('/shop');
            } else {
                setProduct(foundProduct);
            }
        };

        loadProduct();

        const handleStorageChange = (e) => {
            if (e.detail?.key && (e.detail.key.includes('guppy_products'))) {
                loadProduct();
            }
        };

        window.addEventListener('guppy-storage-change', handleStorageChange);
        return () => window.removeEventListener('guppy-storage-change', handleStorageChange);
    }, [id, navigate]);

    if (!product) {
        return <div className="loading-container"><div className="spinner"></div></div>;
    }

    const handleAddToCart = () => {
        const result = addToCart(product.id, quantity);
        if (result.success) {
            alert(`Added ${quantity} ${product.name} to cart!`);
        } else {
            alert(result.error);
        }
    };

    const handleBuyNow = () => {
        const result = addToCart(product.id, quantity);
        if (result.success) {
            navigate('/cart');
        } else {
            alert(result.error);
        }
    };

    return (
        <div className="product-detail">
            <div className="container">
                <button onClick={() => navigate(-1)} className="back-button">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Back
                </button>

                <div className="product-detail-grid">
                    <div className="product-image-section">
                        <div className="product-main-image">
                            <img src={product.imageUrl} alt={product.name} />
                        </div>
                    </div>

                    <div className="product-info-section">
                        <div className="product-header">
                            <span className="product-category-badge">{product.category}</span>
                            <h1 className="product-title">{product.name}</h1>
                            <div className="product-price-large">₹{product.price.toFixed(2)}</div>
                        </div>

                        <div className="product-meta">
                            <div className="meta-item">
                                <span className="meta-label">Color:</span>
                                <span className="meta-value">{product.color}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Stock:</span>
                                <span className={`meta-value ${product.stock <= 5 ? 'low-stock' : ''}`}>
                                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                                </span>
                            </div>
                        </div>

                        <div className="product-description">
                            <h3>Description</h3>
                            <p>{product.description}</p>
                        </div>

                        <div className="product-care">
                            <h3>Care Information</h3>
                            <ul>
                                <li>🌡️ Temperature: 72-82°F (22-28°C)</li>
                                <li>💧 pH Level: 6.8-7.8</li>
                                <li>🐟 Tank Size: Minimum 10 gallons</li>
                                <li>🍽️ Diet: Omnivore - flakes, pellets, live food</li>
                            </ul>
                        </div>

                        {product.stock > 0 && (
                            <div className="product-actions">
                                <div className="quantity-selector">
                                    <label>Quantity:</label>
                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="quantity-btn"
                                        >
                                            -
                                        </button>
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                                            className="quantity-input"
                                            min="1"
                                            max={product.stock}
                                        />
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            className="quantity-btn"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="action-buttons">
                                    <button onClick={handleAddToCart} className="btn-secondary">
                                        Add to Cart
                                    </button>
                                    <button onClick={handleBuyNow} className="btn-primary">
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        )}

                        {product.stock === 0 && (
                            <div className="out-of-stock-notice">
                                <p>This product is currently out of stock. Please check back later.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
