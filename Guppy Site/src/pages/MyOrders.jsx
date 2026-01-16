// My Orders Page
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import orderService, { ORDER_STATUS } from '../services/order.service';
import productService from '../services/product.service';

const MyOrders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        if (user) {
            const userOrders = orderService.getOrdersByUserId(user.id);
            setOrders(userOrders);
        }
    }, [user]);

    const getStatusColor = (status) => {
        const colors = {
            pending: '#f59e0b',
            processing: '#3b82f6',
            shipped: '#8b5cf6',
            delivered: '#10b981',
            cancelled: '#ef4444',
        };
        return colors[status] || '#6b7280';
    };

    if (orders.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📦</div>
                <h2>No Orders Yet</h2>
                <p>You haven't placed any orders yet.</p>
                <a href="/shop" className="btn-primary">Start Shopping</a>
            </div>
        );
    }

    return (
        <div className="orders-page">
            <div className="container">
                <h1 className="page-title">My Orders</h1>

                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <div className="order-info">
                                    <h3>Order #{order.id}</h3>
                                    <p className="order-date">
                                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </p>
                                </div>
                                <div
                                    className="order-status"
                                    style={{ backgroundColor: getStatusColor(order.status) }}
                                >
                                    {order.status.toUpperCase()}
                                </div>
                            </div>

                            <div className="order-items">
                                {order.items.map((item, index) => {
                                    const product = productService.getProductById(item.productId);
                                    return (
                                        <div key={index} className="order-item-row">
                                            {product && (
                                                <img
                                                    src={product.imageUrl}
                                                    alt={item.name}
                                                    className="order-item-image"
                                                />
                                            )}
                                            <div className="order-item-details">
                                                <span className="item-name">{item.name}</span>
                                                <span className="item-qty">Quantity: {item.quantity}</span>
                                            </div>
                                            <div className="order-item-price">
                                                ₹{(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="order-footer">
                                <div className="order-shipping">
                                    <strong>Ship to:</strong> {order.shipping.name}, {order.shipping.city}, {order.shipping.state}
                                </div>
                                <div className="order-total">
                                    <strong>Total:</strong> ₹{order.total.toFixed(2)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyOrders;
