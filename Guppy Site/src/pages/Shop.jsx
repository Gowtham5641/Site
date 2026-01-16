// Shop Page with Filtering and Search
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import productService from '../services/product.service';
import { storage } from '../services/storage';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    // New Hierarchy State
    const [sections, setSections] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedSection, setSelectedSection] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const [selectedColor, setSelectedColor] = useState('all');
    const [sortBy, setSortBy] = useState('default');
    const [colors, setColors] = useState([]);

    const location = useLocation();

    useEffect(() => {
        const loadShopData = () => {
            const allProducts = productService.getAllProducts();
            setProducts(allProducts);
            setFilteredProducts(allProducts);

            // Load hierarchy
            setSections(storage.getItem('guppy_sections') || []);
            setCategories(storage.getItem('guppy_categories') || []);
            setColors(productService.getColors());

            // Check for initial section from Home page navigation
            if (location.state?.sectionId) {
                setSelectedSection(location.state.sectionId);
                // Clean up state so refresh doesn't stick? Optional.
            }
        };

        loadShopData();

        // Listen for updates
        const handleStorageChange = (e) => {
            if (e.detail?.key && (e.detail.key.includes('guppy_'))) {
                loadShopData();
            }
        };

        window.addEventListener('guppy-storage-change', handleStorageChange);
        return () => window.removeEventListener('guppy-storage-change', handleStorageChange);
    }, [location.state]);

    useEffect(() => {
        let result = [...products];

        // Search filter
        if (searchQuery) {
            result = productService.searchProducts(searchQuery);
        }

        // Section Filter
        if (selectedSection !== 'all') {
            result = result.filter(p => p.sectionId === selectedSection);
        }

        // Category Filter
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.categoryId === selectedCategory);
        }

        // Color filter
        if (selectedColor !== 'all') {
            result = result.filter(p => p.color === selectedColor);
        }

        // Sort
        result = productService.sortProducts(result, sortBy);

        setFilteredProducts(result);
    }, [searchQuery, selectedSection, selectedCategory, selectedColor, sortBy, products]);

    return (
        <div className="shop">
            <div className="container">
                <div className="shop-layout">
                    {/* Sidebar Filters */}
                    <aside className="shop-sidebar">
                        <div className="sidebar-header">
                            <h3 className="sidebar-title">Filters</h3>
                            {(selectedSection !== 'all' || selectedCategory !== 'all' || selectedColor !== 'all' || searchQuery) && (
                                <button
                                    className="btn-small btn-outline"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedSection('all');
                                        setSelectedCategory('all');
                                        setSelectedColor('all');
                                    }}
                                    style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem' }}
                                >
                                    Reset
                                </button>
                            )}
                        </div>

                        <div className="filter-group">
                            <h4>Search</h4>
                            <div className="filter-search">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="search-input"
                                    style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-bg)' }}
                                />
                            </div>
                        </div>

                        <div className="filter-group">
                            <h4>Categories</h4>
                            <div className="filter-options">
                                <label className={`filter-checkbox ${selectedSection === 'all' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="section"
                                        checked={selectedSection === 'all'}
                                        onChange={() => { setSelectedSection('all'); setSelectedCategory('all'); }}
                                    />
                                    All Products
                                </label>
                                {sections.map(section => (
                                    <div key={section.id}>
                                        <label className={`filter-checkbox ${selectedSection === section.id ? 'active' : ''}`} style={{ fontWeight: 600, marginTop: '0.5rem' }}>
                                            <input
                                                type="radio"
                                                name="section"
                                                checked={selectedSection === section.id}
                                                onChange={() => { setSelectedSection(section.id); setSelectedCategory('all'); }}
                                            />
                                            {section.name}
                                        </label>

                                        {/* Show categories if section is selected or 'all' */}
                                        {(selectedSection === section.id || selectedSection === 'all') && (
                                            <div style={{ marginLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', marginTop: '0.3rem' }}>
                                                {categories.filter(c => c.sectionId === section.id).map(cat => (
                                                    <label key={cat.id} className={`filter-checkbox ${selectedCategory === cat.id ? 'active' : ''}`} style={{ fontSize: '0.9rem' }}>
                                                        <input
                                                            type="radio"
                                                            name={`category-${section.id}`}
                                                            checked={selectedCategory === cat.id}
                                                            onChange={() => { setSelectedSection(section.id); setSelectedCategory(cat.id); }}
                                                        />
                                                        {cat.name}
                                                    </label>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="filter-group">
                            <h4>Colors</h4>
                            <div className="filter-options">
                                <label className={`filter-checkbox ${selectedColor === 'all' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="color"
                                        checked={selectedColor === 'all'}
                                        onChange={() => setSelectedColor('all')}
                                    />
                                    All Colors
                                </label>
                                {colors.map(color => (
                                    <label key={color} className={`filter-checkbox ${selectedColor === color ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="color"
                                            checked={selectedColor === color}
                                            onChange={() => setSelectedColor(color)}
                                        />
                                        {color}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid Area */}
                    <main className="shop-content">
                        <div className="shop-header">
                            <div>
                                <h1 className="page-title">Shop Collection</h1>
                                <p className="results-count">{filteredProducts.length} products found</p>
                            </div>
                            <div className="sort-group">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="sort-select"
                                >
                                    <option value="default">Sort by: Default</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="products-grid">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="no-results" style={{ textAlign: 'center', padding: '4rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)' }}>
                                <h3>No products found</h3>
                                <p style={{ color: 'var(--color-text-secondary)', margin: '1rem 0' }}>Try adjusting your search or filters.</p>
                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedSection('all');
                                        setSelectedCategory('all');
                                        setSelectedColor('all');
                                    }}
                                    className="btn-primary"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Shop;
