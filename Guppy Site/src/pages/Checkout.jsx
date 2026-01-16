// Checkout Page
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePhone } from '../utils/security';

const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
    "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
    "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir",
    "Ladakh", "Lakshadweep", "Puducherry"
];

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const [shippingInfo, setShippingInfo] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zip: '',
    });

    if (cart.length === 0) {
        navigate('/cart');
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setShippingInfo(prev => ({ ...prev, [name]: value }));
    };

    // Dynamic Shipping Cost: ₹100 for Tamil Nadu, ₹150 for others
    const getShippingCost = () => {
        if (!shippingInfo.state) return 0;
        return shippingInfo.state === 'Tamil Nadu' ? 100 : 150;
    };

    const shippingCost = getShippingCost();
    const subtotal = getCartTotal();
    const total = subtotal + shippingCost;

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!validateEmail(shippingInfo.email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (!validatePhone(shippingInfo.phone)) {
            setError('Please enter a valid phone number');
            return;
        }

        if (!shippingInfo.state) {
            setError('Please select a state');
            return;
        }

        // WhatsApp Forwarding Logic
        let message = `*New Order Request* 🐟\n\n`;
        message += `*Items:*\n`;
        cart.forEach((item, index) => {
            message += `${index + 1}. ${item.name} x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}\n`;
        });
        message += `\n*Summary:*\n`;
        message += `Subtotal: ₹${subtotal.toFixed(2)}\n`;
        message += `Shipping: ₹${shippingCost.toFixed(2)} (${shippingInfo.state})\n`;
        message += `*Total: ₹${total.toFixed(2)}*\n\n`;
        message += `*Shipping Address:*\n`;
        message += `Name: ${shippingInfo.name}\n`;
        message += `Email: ${shippingInfo.email}\n`;
        message += `Address: ${shippingInfo.address}\n`;
        message += `City: ${shippingInfo.city}\n`;
        message += `State: ${shippingInfo.state}\n`;
        message += `ZIP: ${shippingInfo.zip}\n`;
        message += `Phone: ${shippingInfo.phone}\n`;

        const whatsappUrl = `https://wa.me/916374025998?text=${encodeURIComponent(message)}`;

        // Clear cart after forwarding? Maybe not immediately in case they come back, 
        // but typically 'placing order' implies clearing. 
        // For WhatsApp orders, we might want to keep it or clear it. 
        // I'll clear it to prevent duplicate submissions if they think it's done. 
        // Actually, better to just open the window. 
        // clearCart(); // Optional: deciding to keep cart for now in case user cancels WhatsApp.

        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="checkout-page">
            <div className="container">
                <h1 className="page-title">Checkout</h1>

                <div className="checkout-layout">
                    <div className="checkout-form-section">
                        <h2>Shipping Information</h2>

                        {error && <div className="error-message">{error}</div>}

                        <form onSubmit={handleSubmit} className="checkout-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={shippingInfo.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={shippingInfo.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={shippingInfo.phone}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="address">Street Address *</label>
                                <input
                                    type="text"
                                    id="address"
                                    name="address"
                                    value={shippingInfo.address}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="city">City *</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={shippingInfo.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="state">State *</label>
                                    <select
                                        id="state"
                                        name="state"
                                        value={shippingInfo.state}
                                        onChange={handleChange}
                                        required
                                        className="form-control"
                                    >
                                        <option value="">Select State</option>
                                        {indianStates.map(state => (
                                            <option key={state} value={state}>{state}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="zip">PIN Code *</label>
                                    <input
                                        type="text"
                                        id="zip"
                                        name="zip"
                                        value={shippingInfo.zip}
                                        onChange={handleChange}
                                        pattern="[0-9]{6}"
                                        title="Please enter a valid 6-digit PIN code"
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn-primary">
                                <i className="fab fa-whatsapp"></i> Place Order on WhatsApp
                            </button>
                        </form>
                    </div>

                    <div className="order-summary-section">
                        <h2>Order Summary</h2>

                        <div className="summary-items">
                            {cart.map(item => (
                                <div key={item.productId} className="summary-item">
                                    <div className="summary-item-info">
                                        <span className="summary-item-name">{item.name}</span>
                                        <span className="summary-item-qty">x{item.quantity}</span>
                                    </div>
                                    <span className="summary-item-price">
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="summary-totals">
                            <div className="summary-line">
                                <span>Subtotal:</span>
                                <span>₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="summary-line">
                                <span>Shipping:</span>
                                <span>
                                    {shippingInfo.state ? `₹${shippingCost.toFixed(2)}` : 'Calculated at next step'}
                                </span>
                            </div>
                            <div className="summary-line total">
                                <span>Total:</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="secure-checkout-badge">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <span>Secure Checkout via WhatsApp</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
