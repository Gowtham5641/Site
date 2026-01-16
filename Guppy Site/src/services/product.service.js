// Product service for managing guppy products
import { storage, STORAGE_KEYS } from './storage';
import { sanitizeInput } from '../utils/security';

class ProductService {
    /**
     * Get all products
     */
    getAllProducts() {
        return storage.getItem(STORAGE_KEYS.PRODUCTS) || [];
    }

    /**
     * Get product by ID
     */
    getProductById(id) {
        const products = this.getAllProducts();
        return products.find(p => p.id === id);
    }

    /**
     * Get featured products
     */
    getFeaturedProducts() {
        const products = this.getAllProducts();
        return products.filter(p => p.featured);
    }

    /**
     * Search products
     */
    searchProducts(query) {
        const products = this.getAllProducts();
        const searchTerm = query.toLowerCase();

        return products.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm) ||
            p.color.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * Filter products by category
     */
    filterByCategory(category) {
        const products = this.getAllProducts();
        if (!category || category === 'all') return products;
        return products.filter(p => p.category === category);
    }

    /**
     * Filter products by color
     */
    filterByColor(color) {
        const products = this.getAllProducts();
        if (!color || color === 'all') return products;
        return products.filter(p => p.color === color);
    }

    /**
     * Filter products by price range
     */
    filterByPriceRange(min, max) {
        const products = this.getAllProducts();
        return products.filter(p => p.price >= min && p.price <= max);
    }

    /**
     * Sort products
     */
    sortProducts(products, sortBy) {
        const sorted = [...products];

        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return sorted;
        }
    }

    /**
     * Get unique categories
     */
    getCategories() {
        const products = this.getAllProducts();
        return [...new Set(products.map(p => p.category))];
    }

    /**
     * Get unique colors
     */
    getColors() {
        const products = this.getAllProducts();
        return [...new Set(products.map(p => p.color))];
    }

    /**
     * Add new product (Admin only)
     */
    addProduct(productData) {
        const products = this.getAllProducts();

        const newProduct = {
            id: Date.now().toString(),
            name: sanitizeInput(productData.name),
            description: sanitizeInput(productData.description),
            price: parseFloat(productData.price),
            stock: parseInt(productData.stock),
            category: sanitizeInput(productData.category),
            color: sanitizeInput(productData.color),
            imageUrl: productData.imageUrl || '/default-guppy.jpg',
            featured: productData.featured || false,
            createdAt: new Date().toISOString(),
        };

        products.push(newProduct);
        storage.setItem(STORAGE_KEYS.PRODUCTS, products);

        return { success: true, product: newProduct };
    }

    /**
     * Update product (Admin only)
     */
    updateProduct(id, updates) {
        const products = this.getAllProducts();
        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return { success: false, error: 'Product not found' };
        }

        // Sanitize updates
        if (updates.name) updates.name = sanitizeInput(updates.name);
        if (updates.description) updates.description = sanitizeInput(updates.description);
        if (updates.category) updates.category = sanitizeInput(updates.category);
        if (updates.color) updates.color = sanitizeInput(updates.color);
        if (updates.price) updates.price = parseFloat(updates.price);
        if (updates.stock !== undefined) updates.stock = parseInt(updates.stock);

        products[index] = { ...products[index], ...updates };
        storage.setItem(STORAGE_KEYS.PRODUCTS, products);

        return { success: true, product: products[index] };
    }

    /**
     * Delete product (Admin only)
     */
    deleteProduct(id) {
        const products = this.getAllProducts();
        const filtered = products.filter(p => p.id !== id);

        if (filtered.length === products.length) {
            return { success: false, error: 'Product not found' };
        }

        storage.setItem(STORAGE_KEYS.PRODUCTS, filtered);
        return { success: true };
    }

    /**
     * Update stock
     */
    updateStock(id, quantity) {
        const products = this.getAllProducts();
        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return { success: false, error: 'Product not found' };
        }

        products[index].stock = parseInt(quantity);
        storage.setItem(STORAGE_KEYS.PRODUCTS, products);

        return { success: true, product: products[index] };
    }

    /**
     * Decrease stock (for orders)
     */
    decreaseStock(id, quantity) {
        const products = this.getAllProducts();
        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return { success: false, error: 'Product not found' };
        }

        if (products[index].stock < quantity) {
            return { success: false, error: 'Insufficient stock' };
        }

        products[index].stock -= quantity;
        storage.setItem(STORAGE_KEYS.PRODUCTS, products);

        return { success: true };
    }

    /**
     * Get low stock products (Admin)
     */
    getLowStockProducts(threshold = 10) {
        const products = this.getAllProducts();
        return products.filter(p => p.stock <= threshold);
    }
}

export default new ProductService();
