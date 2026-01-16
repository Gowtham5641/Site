// Shopping Cart Context Provider
import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../services/storage';
import productService from '../services/product.service';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Refresh cart prices from latest product data
    const refreshCartPrices = (currentCart) => {
        if (currentCart.length === 0) return currentCart;

        const allProducts = productService.getAllProducts();
        let hasChanges = false;

        const updatedCart = currentCart.map(item => {
            const product = allProducts.find(p => p.id === item.productId);
            if (product && product.price !== item.price) {
                hasChanges = true;
                return { ...item, price: product.price, name: product.name, imageUrl: product.imageUrl };
            }
            return item;
        });

        if (hasChanges) {
            setCart(updatedCart);
            storage.setItem(STORAGE_KEYS.CART, updatedCart);
        }
        return updatedCart;
    };

    useEffect(() => {
        // Load cart from storage
        const savedCart = storage.getItem(STORAGE_KEYS.CART) || [];
        setCart(savedCart);
        // Immediately check for price updates
        refreshCartPrices(savedCart);

        // Listen for product updates to sync prices
        const handleStorageChange = (e) => {
            if (e.detail?.key && (e.detail.key.includes('guppy_products'))) {
                // If products changed, we need to re-read the cart (or current state) and update prices
                setCart(prevCart => refreshCartPrices(prevCart));
            }
        };

        window.addEventListener('guppy-storage-change', handleStorageChange);
        return () => window.removeEventListener('guppy-storage-change', handleStorageChange);
    }, []);

    useEffect(() => {
        // Save cart to storage whenever it changes
        storage.setItem(STORAGE_KEYS.CART, cart);
    }, [cart]);

    const addToCart = (productId, quantity = 1) => {
        const product = productService.getProductById(productId);

        if (!product) {
            return { success: false, error: 'Product not found' };
        }

        if (product.stock < quantity) {
            return { success: false, error: 'Insufficient stock' };
        }

        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            const newQuantity = existingItem.quantity + quantity;
            if (product.stock < newQuantity) {
                return { success: false, error: 'Insufficient stock' };
            }
            setCart(prev => {
                const updated = prev.map(item =>
                    item.productId === productId
                        ? { ...item, quantity: newQuantity, price: product.price } // Update price on add too
                        : item
                );
                return updated;
            });
        } else {
            setCart(prev => [...prev, {
                productId,
                quantity,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
            }]);
        }

        return { success: true };
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.productId !== productId));
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        const product = productService.getProductById(productId);
        if (product && product.stock < quantity) {
            return { success: false, error: 'Insufficient stock' };
        }

        setCart(prev => prev.map(item =>
            item.productId === productId
                ? { ...item, quantity }
                : item
        ));

        return { success: true };
    };

    const clearCart = () => {
        setCart([]);
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
