// Admin Products Management
import React, { useState, useEffect } from 'react';
import productService from '../../services/product.service';
import { storage } from '../../services/storage';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        color: '',
        imageUrl: '',
        featured: false,
    });

    const [sections, setSections] = useState([]);
    const [categories, setCategories] = useState([]);



    useEffect(() => {
        loadProducts();
        setSections(storage.getItem('guppy_sections') || []);
        setCategories(storage.getItem('guppy_categories') || []);
    }, []);

    const loadProducts = () => {
        setProducts(productService.getAllProducts());
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData(product);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            productService.deleteProduct(id);
            loadProducts();
        }
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setFormData({
            name: '',
            description: '',
            price: '',
            stock: '',
            category: '', // Legacy support
            sectionId: '',
            categoryId: '',
            color: '',
            imageUrl: '',
            featured: false,
        });
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingProduct) {
            productService.updateProduct(editingProduct.id, formData);
        } else {
            productService.addProduct(formData);
        }

        setShowModal(false);
        loadProducts();
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    return (
        <div className="admin-products">
            <div className="admin-header">
                <h1>Product Management</h1>
                <button onClick={handleAdd} className="btn-primary">
                    + Add Product
                </button>
            </div>

            <div className="admin-search">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Color</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Featured</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id}>
                                <td>
                                    <img src={product.imageUrl} alt={product.name} className="product-thumb" />
                                </td>
                                <td>{product.name}</td>
                                <td>
                                    {categories.find(c => c.id === product.categoryId)?.name || product.category}
                                    <br />
                                    <small className="text-muted">{sections.find(s => s.id === product.sectionId)?.name}</small>
                                </td>
                                <td>{product.color}</td>
                                <td>₹{product.price.toFixed(2)}</td>
                                <td>
                                    <span className={`stock-badge ${product.stock <= 5 ? 'low' : ''}`}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td>{product.featured ? '⭐' : '-'}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button onClick={() => handleEdit(product)} className="btn-icon">
                                            ✏️
                                        </button>
                                        <button onClick={() => handleDelete(product.id)} className="btn-icon">
                                            🗑️
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
                            <button onClick={() => setShowModal(false)} className="modal-close">
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="product-form">
                            <div className="form-group">
                                <label>Product Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Price *</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Stock *</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Section *</label>
                                    <select
                                        name="sectionId"
                                        value={formData.sectionId}
                                        onChange={(e) => {
                                            setFormData(prev => ({
                                                ...prev,
                                                sectionId: e.target.value,
                                                categoryId: '' // Reset category when section changes
                                            }));
                                        }}
                                        required
                                    >
                                        <option value="">Select Section</option>
                                        {sections.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Category *</label>
                                    <select
                                        name="categoryId"
                                        value={formData.categoryId}
                                        onChange={handleChange}
                                        required
                                        disabled={!formData.sectionId}
                                    >
                                        <option value="">Select Category</option>
                                        {categories
                                            .filter(c => c.sectionId === formData.sectionId)
                                            .map(c => (
                                                <option key={c.id} value={c.id}>{c.name}</option>
                                            ))
                                        }
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Color *</label>
                                    <input
                                        type="text"
                                        name="color"
                                        value={formData.color}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Image URL</label>
                                <input
                                    type="text"
                                    name="imageUrl"
                                    value={formData.imageUrl}
                                    onChange={handleChange}
                                    placeholder="/guppy1.jpg"
                                />
                            </div>

                            <div className="form-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        name="featured"
                                        checked={formData.featured}
                                        onChange={handleChange}
                                    />
                                    Featured Product
                                </label>
                            </div>

                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editingProduct ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
