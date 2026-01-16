// Payment Page with Security Features
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import orderService from '../services/order.service';
import { validateCreditCard, validateCVV, validateCardExpiry } from '../utils/security';

const Payment = () => {
    const navigate = useNavigate();
    const { cart, clearCart } = useCart();
    const { user } = useAuth();

    // State
    const [paymentInfo, setPaymentInfo] = useState({
        cardNumber: '',
        cardName: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Derived state from session
    const checkoutData = JSON.parse(sessionStorage.getItem('guppy_checkout') || 'null');

    // Redirect if no session data
    useEffect(() => {
        if (!checkoutData) {
            navigate('/cart');
        }
    }, [checkoutData, navigate]);

    if (!checkoutData) return null;

    const { shippingDetails: shippingInfo, shippingCost, totalAmount: total } = checkoutData;

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];

        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    const handleCardNumberChange = (e) => {
        const formatted = formatCardNumber(e.target.value);
        if (formatted.replace(/\s/g, '').length <= 16) {
            setPaymentInfo(prev => ({ ...prev, cardNumber: formatted }));
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPaymentInfo(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate card number
        if (!validateCreditCard(paymentInfo.cardNumber)) {
            setError('Invalid credit card number');
            return;
        }

        // Validate CVV
        if (!validateCVV(paymentInfo.cvv)) {
            setError('Invalid CVV (must be 3 or 4 digits)');
            return;
        }

        // Validate expiry
        if (!validateCardExpiry(paymentInfo.expiryMonth, paymentInfo.expiryYear)) {
            setError('Card has expired or invalid expiry date');
            return;
        }

        setLoading(true);

        // Simulate payment processing
        setTimeout(() => {
            // Create order
            const orderData = {
                userId: user.id,
                items: cart.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.price,
                    name: item.name,
                })),
                total: total,
                shipping: shippingInfo,
                payment: {
                    method: 'Credit Card',
                    lastFourDigits: paymentInfo.cardNumber.slice(-4),
                },
            };

            const result = orderService.createOrder(orderData);

            if (result.success) {
                clearCart();
                // Clear checkout session
                sessionStorage.removeItem('guppy_checkout');
                navigate('/order-confirmation', { state: { order: result.order } });
            } else {
                setError(result.error);
                setLoading(false);
            }
        }, 2000); // Simulate processing delay
    };

    return (
        <div className="payment-page">
            <div className="container">
                <h1 className="page-title">Secure Payment</h1>

                <div className="payment-layout">
                    <div className="payment-form-section">
                        <div className="security-notice">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <div>
                                <strong>Secure Payment</strong>
                                <p>Your payment information is encrypted and secure</p>
                            </div>
                        </div>

                        {error && <div className="error-message">{error}</div>}

                        <form onSubmit={handleSubmit} className="payment-form">
                            <div className="form-group">
                                <label htmlFor="cardNumber">Card Number *</label>
                                <input
                                    type="text"
                                    id="cardNumber"
                                    name="cardNumber"
                                    value={paymentInfo.cardNumber}
                                    onChange={handleCardNumberChange}
                                    placeholder="1234 5678 9012 3456"
                                    required
                                    autoComplete="cc-number"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="cardName">Cardholder Name *</label>
                                <input
                                    type="text"
                                    id="cardName"
                                    name="cardName"
                                    value={paymentInfo.cardName}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                    autoComplete="cc-name"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="expiryMonth">Expiry Month *</label>
                                    <input
                                        type="text"
                                        id="expiryMonth"
                                        name="expiryMonth"
                                        value={paymentInfo.expiryMonth}
                                        onChange={handleChange}
                                        placeholder="MM"
                                        maxLength="2"
                                        required
                                        autoComplete="cc-exp-month"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="expiryYear">Expiry Year *</label>
                                    <input
                                        type="text"
                                        id="expiryYear"
                                        name="expiryYear"
                                        value={paymentInfo.expiryYear}
                                        onChange={handleChange}
                                        placeholder="YYYY"
                                        maxLength="4"
                                        required
                                        autoComplete="cc-exp-year"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="cvv">CVV *</label>
                                    <input
                                        type="text"
                                        id="cvv"
                                        name="cvv"
                                        value={paymentInfo.cvv}
                                        onChange={handleChange}
                                        placeholder="123"
                                        maxLength="4"
                                        required
                                        autoComplete="cc-csc"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn-primary payment-submit"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <div className="spinner-small"></div>
                                        Processing...
                                    </>
                                ) : (
                                    `Pay ₹${total.toFixed(2)}`
                                )}
                            </button>
                        </form>

                        <div className="payment-security-badges">
                            <div className="security-badge">🔒 SSL Encrypted</div>
                            <div className="security-badge">💳 PCI Compliant</div>
                            <div className="security-badge">✓ Secure Checkout</div>
                        </div>

                        <p className="payment-disclaimer">
                            <strong>Note:</strong> This is a demo payment form. In production, payment
                            processing should be handled by a secure payment gateway (Stripe, PayPal, etc.).
                            Never store credit card information client-side.
                        </p>
                    </div>

                    <div className="payment-summary">
                        <h2>Order Review</h2>

                        <div className="shipping-review">
                            <h3>Shipping Address</h3>
                            <p>{shippingInfo.name}</p>
                            <p>{shippingInfo.address}</p>
                            <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
                            <p>{shippingInfo.phone}</p>
                        </div>

                        <div className="items-review">
                            <h3>Items ({cart.length})</h3>
                            {cart.map(item => (
                                <div key={item.productId} className="review-item">
                                    <span>{item.name} x{item.quantity}</span>
                                    <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="payment-totals">
                            <div className="total-line">
                                <span>Subtotal:</span>
                                <span>₹{(total - shippingCost).toFixed(2)}</span>
                            </div>
                            <div className="total-line">
                                <span>Shipping:</span>
                                <span>₹{shippingCost.toFixed(2)}</span>
                            </div>
                            <div className="total-line final">
                                <span>Total:</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
