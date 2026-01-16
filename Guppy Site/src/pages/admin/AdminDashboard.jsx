// Admin Dashboard
import React, { useState, useEffect } from 'react';
import orderService from '../../services/order.service';
import productService from '../../services/product.service';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentOrders, setRecentOrders] = useState([]);
    const [lowStockProducts, setLowStockProducts] = useState([]);

    useEffect(() => {
        setStats(orderService.getOrderStats());
        setRecentOrders(orderService.getRecentOrders(5));
        setLowStockProducts(productService.getLowStockProducts(10));
    }, []);

    if (!stats) {
        return <div className="loading-container"><div className="spinner"></div></div>;
    }

    return (
        <div className="admin-dashboard">
            <h1>Dashboard</h1>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon" style={{ backgroundColor: '#10b981' }}>
                        💰
                    </div>
                    <div className="stat-info">
                        <h3>Total Revenue</h3>
                        <p className="stat-value">₹{stats.totalRevenue.toFixed(2)}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ backgroundColor: '#3b82f6' }}>
                        📦
                    </div>
                    <div className="stat-info">
                        <h3>Total Orders</h3>
                        <p className="stat-value">{stats.total}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ backgroundColor: '#f59e0b' }}>
                        ⏳
                    </div>
                    <div className="stat-info">
                        <h3>Pending Orders</h3>
                        <p className="stat-value">{stats.pending}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ backgroundColor: '#8b5cf6' }}>
                        🚚
                    </div>
                    <div className="stat-info">
                        <h3>Shipped Orders</h3>
                        <p className="stat-value">{stats.shipped}</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-sections">
                <div className="dashboard-section">
                    <h2>Recent Orders</h2>
                    <div className="recent-orders">
                        {recentOrders.length > 0 ? (
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map(order => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td>{order.shipping.name}</td>
                                            <td>₹{order.total.toFixed(2)}</td>
                                            <td>
                                                <span className={`status-badge status-${order.status}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p>No orders yet</p>
                        )}
                    </div>
                </div>

                <div className="dashboard-section">
                    <h2>Low Stock Alert</h2>
                    <div className="low-stock-list">
                        {lowStockProducts.length > 0 ? (
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Category</th>
                                        <th>Stock</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lowStockProducts.map(product => (
                                        <tr key={product.id}>
                                            <td>{product.name}</td>
                                            <td>{product.category}</td>
                                            <td>
                                                <span className={`stock-badge ${product.stock === 0 ? 'out' : 'low'}`}>
                                                    {product.stock}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p>All products are well stocked!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
