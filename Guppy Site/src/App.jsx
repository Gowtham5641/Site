// App.jsx - Main Application Component with Routing
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { initializeData } from './services/storage';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import OrderConfirmation from './pages/OrderConfirmation';
import MyOrders from './pages/MyOrders';
import About from './pages/About';
import Contact from './pages/Contact';
import CareGuide from './pages/CareGuide';
import FAQ from './pages/FAQ';
import Policies from './pages/Policies';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
import AdminContent from './pages/admin/AdminContent';

// Initialize data on app load
initializeData();

function App() {
    return (
        <Router>
            <AuthProvider>
                <CartProvider>
                    <Routes>
                        {/* Public Routes with Header/Footer */}
                        <Route path="/" element={<Layout><Home /></Layout>} />
                        <Route path="/shop" element={<Layout><Shop /></Layout>} />
                        <Route path="/about" element={<Layout><About /></Layout>} />
                        <Route path="/contact" element={<Layout><Contact /></Layout>} />
                        <Route path="/care-guide" element={<Layout><CareGuide /></Layout>} />
                        <Route path="/faq" element={<Layout><FAQ /></Layout>} />
                        <Route path="/policies" element={<Layout><Policies /></Layout>} />
                        <Route path="/product/:id" element={<Layout><ProductDetail /></Layout>} />
                        <Route path="/cart" element={<Layout><Cart /></Layout>} />
                        <Route path="/login" element={<Layout><Login /></Layout>} />
                        <Route path="/register" element={<Layout><Register /></Layout>} />

                        {/* Protected Customer Routes */}
                        <Route path="/checkout" element={
                            <Layout>
                                <ProtectedRoute>
                                    <Checkout />
                                </ProtectedRoute>
                            </Layout>
                        } />
                        <Route path="/payment" element={
                            <Layout>
                                <ProtectedRoute>
                                    <Payment />
                                </ProtectedRoute>
                            </Layout>
                        } />
                        <Route path="/order-confirmation" element={
                            <Layout>
                                <ProtectedRoute>
                                    <OrderConfirmation />
                                </ProtectedRoute>
                            </Layout>
                        } />
                        <Route path="/orders" element={
                            <Layout>
                                <ProtectedRoute>
                                    <MyOrders />
                                </ProtectedRoute>
                            </Layout>
                        } />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                            <ProtectedRoute adminOnly={true}>
                                <AdminLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<AdminDashboard />} />
                            <Route path="products" element={<AdminProducts />} />
                            <Route path="categories" element={<AdminCategories />} />
                            <Route path="orders" element={<AdminOrders />} />
                            <Route path="users" element={<AdminUsers />} />
                            <Route path="content" element={<AdminContent />} />
                        </Route>
                    </Routes>
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}

// Layout wrapper for public pages
function Layout({ children }) {
    return (
        <>
            <Header />
            <main className="main-content">{children}</main>
            <Footer />
        </>
    );
}

export default App;
