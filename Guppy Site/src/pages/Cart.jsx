// Shopping Cart Page
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <div className="empty-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some beautiful guppies to your cart!</p>
                <Link to="/shop" className="btn-primary">
                    Browse Shop
                </Link>
            </div>
        );
    }

    const handleCheckout = () => {
        if (!user) {
            navigate('/login?redirect=/checkout');
        } else {
            navigate('/checkout');
        }
    };

    return (
        <div className="cart-page">
            <div className="container">
                <h1 className="page-title">Shopping Cart</h1>

                <div className="cart-layout">
                    <div className="cart-items">
                        {cart.map(item => (
                            <div key={item.productId} className="cart-item">
                                <div className="cart-item-image">
                                    <img src={item.imageUrl} alt={item.name} />
                                </div>

                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p className="cart-item-price">₹{item.price.toFixed(2)} each</p>
                                </div>

                                <div className="cart-item-quantity">
                                    <button
                                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                        className="quantity-btn"
                                    >
                                        -
                                    </button>
                                    <span className="quantity-display">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                        className="quantity-btn"
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="cart-item-total">
                                    ₹{(item.price * item.quantity).toFixed(2)}
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.productId)}
                                    className="remove-btn"
                                    title="Remove item"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                    </svg>
                                </button>
                            </div>
                        ))}

                        <button onClick={clearCart} className="clear-cart-btn">
                            Clear Cart
                        </button>
                    </div>

                    <div className="cart-summary">
                        <h2>Order Summary</h2>

                        <div className="summary-line">
                            <span>Subtotal:</span>
                            <span>₹{getCartTotal().toFixed(2)}</span>
                        </div>

                        <div className="summary-line">
                            <span>Shipping:</span>
                            <span>Calculated at checkout</span>
                        </div>

                        <div className="summary-line total">
                            <span>Total:</span>
                            <span>₹{getCartTotal().toFixed(2)}</span>
                        </div>

                        <button onClick={handleCheckout} className="checkout-btn">
                            Proceed to Checkout
                        </button>

                        <Link to="/shop" className="continue-shopping">
                            ← Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
