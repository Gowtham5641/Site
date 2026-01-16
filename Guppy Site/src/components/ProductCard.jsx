// Product Card Component
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        const result = addToCart(product.id);
        if (result.success) {
            alert('Added to cart!');
        } else {
            alert(result.error);
        }
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            <div className="product-image">
                <img src={product.imageUrl} alt={product.name} />
                {product.stock <= 5 && product.stock > 0 && (
                    <span className="stock-badge low">Only {product.stock} left!</span>
                )}
                {product.stock === 0 && (
                    <span className="stock-badge out">Out of Stock</span>
                )}
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-category">{product.category}</p>

                <div className="product-footer">
                    <span className="product-price">₹{product.price.toFixed(2)}</span>
                    <button
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                    >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
