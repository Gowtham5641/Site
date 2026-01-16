// Order Confirmation Page
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const OrderConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const order = location.state?.order;

    if (!order) {
        navigate('/');
        return null;
    }

    return (
        <div className="confirmation-page">
            <div className="container">
                <div className="confirmation-card">
                    <div className="success-icon">✓</div>
                    <h1>Order Confirmed!</h1>
                    <p className="confirmation-message">
                        Thank you for your purchase. Your order has been successfully placed.
                    </p>

                    <div className="order-details">
                        <h2>Order Details</h2>

                        <div className="detail-row">
                            <span className="detail-label">Order ID:</span>
                            <span className="detail-value">#{order.id}</span>
                        </div>

                        <div className="detail-row">
                            <span className="detail-label">Order Date:</span>
                            <span className="detail-value">
                                {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="detail-row">
                            <span className="detail-label">Total Amount:</span>
                            <span className="detail-value">${order.total.toFixed(2)}</span>
                        </div>

                        <div className="detail-section">
                            <h3>Shipping Address</h3>
                            <p>{order.shipping.name}</p>
                            <p>{order.shipping.address}</p>
                            <p>{order.shipping.city}, {order.shipping.state} {order.shipping.zip}</p>
                            <p>{order.shipping.phone}</p>
                        </div>

                        <div className="detail-section">
                            <h3>Items Ordered</h3>
                            {order.items.map((item, index) => (
                                <div key={index} className="order-item">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="confirmation-notice">
                        <p>
                            A confirmation email has been sent to <strong>{order.shipping.email}</strong>
                        </p>
                        <p>
                            We'll notify you when your order ships. Expected delivery: 5-7 business days.
                        </p>
                    </div>

                    <div className="confirmation-actions">
                        <Link to="/orders" className="btn-primary">
                            View My Orders
                        </Link>
                        <Link to="/shop" className="btn-secondary">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;
