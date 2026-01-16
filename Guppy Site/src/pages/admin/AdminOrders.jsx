// Admin Orders Management
import React, { useState, useEffect } from 'react';
import orderService, { ORDER_STATUS } from '../../services/order.service';
import productService from '../../services/product.service';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = () => {
        setOrders(orderService.getAllOrders());
    };

    const filteredOrders = filterStatus === 'all'
        ? orders
        : orders.filter(o => o.status === filterStatus);

    const handleStatusChange = (orderId, newStatus) => {
        orderService.updateOrderStatus(orderId, newStatus);
        loadOrders();
        if (selectedOrder && selectedOrder.id === orderId) {
            setSelectedOrder(orderService.getOrderById(orderId));
        }
    };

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

    return (
        <div className="admin-orders">
            <h1>Order Management</h1>

            <div className="admin-filters">
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="filter-select"
                >
                    <option value="all">All Orders</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>

            <div className="orders-layout">
                <div className="orders-list-section">
                    <div className="admin-table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Items</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map(order => (
                                    <tr
                                        key={order.id}
                                        className={selectedOrder?.id === order.id ? 'selected' : ''}
                                    >
                                        <td>#{order.id}</td>
                                        <td>{order.shipping.name}</td>
                                        <td>{order.items.length} items</td>
                                        <td>₹{order.total.toFixed(2)}</td>
                                        <td>
                                            <span
                                                className="status-badge"
                                                style={{ backgroundColor: getStatusColor(order.status) }}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td>
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="btn-small"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {selectedOrder && (
                    <div className="order-detail-section">
                        <div className="order-detail-card">
                            <div className="order-detail-header">
                                <h2>Order #{selectedOrder.id}</h2>
                                <button onClick={() => setSelectedOrder(null)} className="close-btn">
                                    ✕
                                </button>
                            </div>

                            <div className="order-detail-content">
                                <div className="detail-group">
                                    <h3>Order Status</h3>
                                    <select
                                        value={selectedOrder.status}
                                        onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                                        className="status-select"
                                    >
                                        <option value={ORDER_STATUS.PENDING}>Pending</option>
                                        <option value={ORDER_STATUS.PROCESSING}>Processing</option>
                                        <option value={ORDER_STATUS.SHIPPED}>Shipped</option>
                                        <option value={ORDER_STATUS.DELIVERED}>Delivered</option>
                                        <option value={ORDER_STATUS.CANCELLED}>Cancelled</option>
                                    </select>
                                </div>

                                <div className="detail-group">
                                    <h3>Customer Information</h3>
                                    <p><strong>Name:</strong> {selectedOrder.shipping.name}</p>
                                    <p><strong>Email:</strong> {selectedOrder.shipping.email}</p>
                                    <p><strong>Phone:</strong> {selectedOrder.shipping.phone}</p>
                                </div>

                                <div className="detail-group">
                                    <h3>Shipping Address</h3>
                                    <p>{selectedOrder.shipping.address}</p>
                                    <p>{selectedOrder.shipping.city}, {selectedOrder.shipping.state} {selectedOrder.shipping.zip}</p>
                                </div>

                                <div className="detail-group">
                                    <h3>Order Items</h3>
                                    <div className="order-items-list">
                                        {selectedOrder.items.map((item, index) => {
                                            const product = productService.getProductById(item.productId);
                                            return (
                                                <div key={index} className="order-item-detail">
                                                    {product && (
                                                        <img
                                                            src={product.imageUrl}
                                                            alt={item.name}
                                                            className="item-thumb"
                                                        />
                                                    )}
                                                    <div className="item-info">
                                                        <p className="item-name">{item.name}</p>
                                                        <p className="item-qty">Quantity: {item.quantity}</p>
                                                    </div>
                                                    <div className="item-price">
                                                        ₹{(item.price * item.quantity).toFixed(2)}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="detail-group">
                                    <h3>Order Total</h3>
                                    <p className="order-total-amount">₹{selectedOrder.total.toFixed(2)}</p>
                                </div>

                                <div className="detail-group">
                                    <h3>Payment Information</h3>
                                    <p><strong>Method:</strong> {selectedOrder.payment.method}</p>
                                    <p><strong>Card:</strong> **** **** **** {selectedOrder.payment.lastFourDigits}</p>
                                </div>

                                <div className="detail-group">
                                    <p className="order-date">
                                        <strong>Placed on:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}
                                    </p>
                                    <p className="order-date">
                                        <strong>Last updated:</strong> {new Date(selectedOrder.updatedAt).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminOrders;
