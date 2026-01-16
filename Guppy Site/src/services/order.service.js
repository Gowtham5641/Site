// Order service for managing customer orders
import { storage, STORAGE_KEYS } from './storage';
import { sanitizeInput } from '../utils/security';
import productService from './product.service';

const ORDER_STATUS = {
    PENDING: 'pending',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled',
};

class OrderService {
    /**
     * Create new order
     */
    createOrder(orderData) {
        const orders = storage.getItem(STORAGE_KEYS.ORDERS) || [];

        // Validate stock availability
        for (const item of orderData.items) {
            const product = productService.getProductById(item.productId);
            if (!product) {
                return { success: false, error: `Product ${item.productId} not found` };
            }
            if (product.stock < item.quantity) {
                return { success: false, error: `Insufficient stock for ${product.name}` };
            }
        }

        // Decrease stock
        for (const item of orderData.items) {
            const result = productService.decreaseStock(item.productId, item.quantity);
            if (!result.success) {
                return result;
            }
        }

        // Create order
        const newOrder = {
            id: Date.now().toString(),
            userId: orderData.userId,
            items: orderData.items,
            total: orderData.total,
            shipping: {
                name: sanitizeInput(orderData.shipping.name),
                email: sanitizeInput(orderData.shipping.email),
                phone: sanitizeInput(orderData.shipping.phone),
                address: sanitizeInput(orderData.shipping.address),
                city: sanitizeInput(orderData.shipping.city),
                state: sanitizeInput(orderData.shipping.state),
                zip: sanitizeInput(orderData.shipping.zip),
            },
            payment: {
                method: orderData.payment.method,
                lastFourDigits: orderData.payment.lastFourDigits,
            },
            status: ORDER_STATUS.PENDING,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        orders.push(newOrder);
        storage.setItem(STORAGE_KEYS.ORDERS, orders);

        return { success: true, order: newOrder };
    }

    /**
     * Get all orders
     */
    getAllOrders() {
        return storage.getItem(STORAGE_KEYS.ORDERS) || [];
    }

    /**
     * Get order by ID
     */
    getOrderById(id) {
        const orders = this.getAllOrders();
        return orders.find(o => o.id === id);
    }

    /**
     * Get orders by user ID
     */
    getOrdersByUserId(userId) {
        const orders = this.getAllOrders();
        return orders.filter(o => o.userId === userId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    /**
     * Update order status (Admin)
     */
    updateOrderStatus(orderId, status) {
        const orders = this.getAllOrders();
        const index = orders.findIndex(o => o.id === orderId);

        if (index === -1) {
            return { success: false, error: 'Order not found' };
        }

        if (!Object.values(ORDER_STATUS).includes(status)) {
            return { success: false, error: 'Invalid status' };
        }

        orders[index].status = status;
        orders[index].updatedAt = new Date().toISOString();
        storage.setItem(STORAGE_KEYS.ORDERS, orders);

        return { success: true, order: orders[index] };
    }

    /**
     * Cancel order
     */
    cancelOrder(orderId, userId, isAdmin = false) {
        const orders = this.getAllOrders();
        const index = orders.findIndex(o => o.id === orderId);

        if (index === -1) {
            return { success: false, error: 'Order not found' };
        }

        // Check authorization
        if (!isAdmin && orders[index].userId !== userId) {
            return { success: false, error: 'Unauthorized' };
        }

        // Can only cancel pending or processing orders
        if (!['pending', 'processing'].includes(orders[index].status)) {
            return { success: false, error: 'Cannot cancel order in current status' };
        }

        // Restore stock
        for (const item of orders[index].items) {
            const product = productService.getProductById(item.productId);
            if (product) {
                productService.updateStock(item.productId, product.stock + item.quantity);
            }
        }

        orders[index].status = ORDER_STATUS.CANCELLED;
        orders[index].updatedAt = new Date().toISOString();
        storage.setItem(STORAGE_KEYS.ORDERS, orders);

        return { success: true, order: orders[index] };
    }

    /**
     * Get order statistics (Admin)
     */
    getOrderStats() {
        const orders = this.getAllOrders();

        const stats = {
            total: orders.length,
            pending: orders.filter(o => o.status === ORDER_STATUS.PENDING).length,
            processing: orders.filter(o => o.status === ORDER_STATUS.PROCESSING).length,
            shipped: orders.filter(o => o.status === ORDER_STATUS.SHIPPED).length,
            delivered: orders.filter(o => o.status === ORDER_STATUS.DELIVERED).length,
            cancelled: orders.filter(o => o.status === ORDER_STATUS.CANCELLED).length,
            totalRevenue: orders
                .filter(o => o.status !== ORDER_STATUS.CANCELLED)
                .reduce((sum, o) => sum + o.total, 0),
        };

        return stats;
    }

    /**
     * Get recent orders (Admin)
     */
    getRecentOrders(limit = 10) {
        const orders = this.getAllOrders();
        return orders
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, limit);
    }
}

export { ORDER_STATUS };
export default new OrderService();
