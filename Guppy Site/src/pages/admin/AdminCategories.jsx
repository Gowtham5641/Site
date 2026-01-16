import React, { useState, useEffect } from 'react';
import { storage } from '../../services/storage';

const AdminCategories = () => {
    const [sections, setSections] = useState([]);
    const [categories, setCategories] = useState([]);
    const [view, setView] = useState('categories'); // 'sections' or 'categories'

    // Form States
    const [formData, setFormData] = useState({ id: '', name: '', description: '', sectionId: '' });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setSections(storage.getItem('guppy_sections') || []);
        setCategories(storage.getItem('guppy_categories') || []);
    };

    const handleResetForm = () => {
        setFormData({ id: '', name: '', description: '', sectionId: '' });
        setIsEditing(false);
    };

    const handleSubmitSection = (e) => {
        e.preventDefault();
        const newSections = [...sections];
        if (isEditing) {
            const index = newSections.findIndex(s => s.id === formData.id);
            if (index !== -1) newSections[index] = { ...formData };
        } else {
            newSections.push({ ...formData, id: `sec_${Date.now()}` });
        }
        storage.setItem('guppy_sections', newSections);
        loadData();
        handleResetForm();
    };

    const handleSubmitCategory = (e) => {
        e.preventDefault();
        const newCategories = [...categories];
        if (isEditing) {
            const index = newCategories.findIndex(c => c.id === formData.id);
            if (index !== -1) newCategories[index] = { ...formData };
        } else {
            newCategories.push({ ...formData, id: `cat_${Date.now()}` });
        }
        storage.setItem('guppy_categories', newCategories);
        loadData();
        handleResetForm();
    };

    const handleDelete = (id, type) => {
        if (!confirm('Are you sure? This might affect products linked to this item.')) return;

        if (type === 'section') {
            const newSections = sections.filter(s => s.id !== id);
            storage.setItem('guppy_sections', newSections);
            // Optional: Delete or unlink categories in this section?
        } else {
            const newCategories = categories.filter(c => c.id !== id);
            storage.setItem('guppy_categories', newCategories);
        }
        loadData();
    };

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Categories & Sections</h1>
                <div className="view-toggles">
                    <button
                        className={`btn-secondary ${view === 'sections' ? 'active' : ''}`}
                        onClick={() => { setView('sections'); handleResetForm(); }}
                    >
                        Manage Sections
                    </button>
                    <button
                        className={`btn-secondary ${view === 'categories' ? 'active' : ''}`}
                        onClick={() => { setView('categories'); handleResetForm(); }}
                    >
                        Manage Categories
                    </button>
                </div>
            </div>

            <div className="admin-content-card">
                <h2>{isEditing ? 'Edit' : 'Add New'} {view === 'sections' ? 'Section' : 'Category'}</h2>
                <form onSubmit={view === 'sections' ? handleSubmitSection : handleSubmitCategory} className="admin-form">
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    {view === 'categories' && (
                        <div className="form-group">
                            <label>Parent Section</label>
                            <select
                                value={formData.sectionId}
                                onChange={(e) => setFormData({ ...formData, sectionId: e.target.value })}
                                required
                            >
                                <option value="">Select Section</option>
                                {sections.map(s => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="form-group">
                        <label>Description (Optional)</label>
                        <input
                            type="text"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-primary">{isEditing ? 'Update' : 'Create'}</button>
                        {isEditing && <button type="button" onClick={handleResetForm} className="btn-secondary">Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="admin-table-container mt-4">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            {view === 'categories' && <th>Section</th>}
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {view === 'sections' ? (
                            sections.map(s => (
                                <tr key={s.id}>
                                    <td>{s.name}</td>
                                    <td>{s.description || '-'}</td>
                                    <td>
                                        <button onClick={() => { setFormData(s); setIsEditing(true); }} className="btn-icon">✏️</button>
                                        <button onClick={() => handleDelete(s.id, 'section')} className="btn-icon">🗑️</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            categories.map(c => {
                                const sectionName = sections.find(s => s.id === c.sectionId)?.name || 'Unknown';
                                return (
                                    <tr key={c.id}>
                                        <td>{c.name}</td>
                                        <td><span className="badge">{sectionName}</span></td>
                                        <td>{c.description || '-'}</td>
                                        <td>
                                            <button onClick={() => { setFormData(c); setIsEditing(true); }} className="btn-icon">✏️</button>
                                            <button onClick={() => handleDelete(c.id, 'category')} className="btn-icon">🗑️</button>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <style>{`
                .view-toggles { display: flex; gap: 1rem; }
                .view-toggles .active { background-color: var(--color-primary); color: white; border-color: var(--color-primary); }
                .mt-4 { margin-top: 2rem; }
            `}</style>
        </div>
    );
};

export default AdminCategories;
