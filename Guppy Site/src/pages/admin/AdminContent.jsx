import React, { useState, useEffect } from 'react';
import { storage } from '../../services/storage';

const AdminContent = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [content, setContent] = useState({
        siteTitle: '',
        aboutText: '',
        contactEmail: '',
        contactPhone: '',
        contactAddress: '',
        returnPolicy: '',
        careGuide: '',
        faq: []
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadContent();
    }, []);

    const loadContent = () => {
        const savedContent = storage.getItem('guppy_content');
        if (savedContent) {
            setContent(savedContent);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setContent(prev => ({ ...prev, [name]: value }));
    };

    const handleFaqChange = (index, field, value) => {
        const newFaq = [...content.faq];
        newFaq[index][field] = value;
        setContent(prev => ({ ...prev, faq: newFaq }));
    };

    const addFaq = () => {
        setContent(prev => ({ ...prev, faq: [...prev.faq, { q: '', a: '' }] }));
    };

    const removeFaq = (index) => {
        const newFaq = content.faq.filter((_, i) => i !== index);
        setContent(prev => ({ ...prev, faq: newFaq }));
    };

    const handleSave = () => {
        storage.setItem('guppy_content', content);
        setMessage('Content saved successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Content Management</h1>
                <button onClick={handleSave} className="btn-primary">
                    Save Changes
                </button>
            </div>

            {message && <div className="success-message">{message}</div>}

            <div className="admin-tabs">
                <button
                    className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
                    onClick={() => setActiveTab('general')}
                >
                    General & Contact
                </button>
                <button
                    className={`tab-btn ${activeTab === 'pages' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pages')}
                >
                    Pages & Policies
                </button>
                <button
                    className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
                    onClick={() => setActiveTab('faq')}
                >
                    FAQ
                </button>
            </div>

            <div className="admin-content-card">
                {activeTab === 'general' && (
                    <div className="cms-section">
                        <div className="form-group">
                            <label>Site Title</label>
                            <input
                                type="text"
                                name="siteTitle"
                                value={content.siteTitle}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Contact Email</label>
                            <input
                                type="email"
                                name="contactEmail"
                                value={content.contactEmail}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Contact Phone</label>
                            <input
                                type="text"
                                name="contactPhone"
                                value={content.contactPhone}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <textarea
                                name="contactAddress"
                                value={content.contactAddress}
                                onChange={handleChange}
                                rows="3"
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'pages' && (
                    <div className="cms-section">
                        <div className="form-group">
                            <label>About Us Text (Markdown supported)</label>
                            <textarea
                                name="aboutText"
                                value={content.aboutText}
                                onChange={handleChange}
                                rows="8"
                            />
                        </div>
                        <div className="form-group">
                            <label>Return Policy</label>
                            <textarea
                                name="returnPolicy"
                                value={content.returnPolicy}
                                onChange={handleChange}
                                rows="6"
                            />
                        </div>
                        <div className="form-group">
                            <label>Care Guide Content</label>
                            <textarea
                                name="careGuide"
                                value={content.careGuide}
                                onChange={handleChange}
                                rows="8"
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'faq' && (
                    <div className="cms-section">
                        <h3>Frequently Asked Questions</h3>
                        {content.faq.map((item, index) => (
                            <div key={index} className="faq-editor-item">
                                <div className="form-group">
                                    <label>Question {index + 1}</label>
                                    <input
                                        type="text"
                                        value={item.q}
                                        onChange={(e) => handleFaqChange(index, 'q', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Answer</label>
                                    <textarea
                                        value={item.a}
                                        onChange={(e) => handleFaqChange(index, 'a', e.target.value)}
                                        rows="2"
                                    />
                                </div>
                                <button
                                    className="btn-danger btn-small"
                                    onClick={() => removeFaq(index)}
                                >
                                    Remove
                                </button>
                                <hr />
                            </div>
                        ))}
                        <button onClick={addFaq} className="btn-secondary">
                            + Add Question
                        </button>
                    </div>
                )}
            </div>

            <style>{`
                .admin-tabs {
                    display: flex;
                    gap: 1rem;
                    margin-bottom: 2rem;
                    border-bottom: 1px solid var(--color-border);
                }
                .tab-btn {
                    padding: 0.75rem 1.5rem;
                    background: transparent;
                    color: var(--color-text-secondary);
                    border-bottom: 2px solid transparent;
                    font-weight: 500;
                }
                .tab-btn.active {
                    color: var(--color-primary);
                    border-bottom-color: var(--color-primary);
                }
                .tab-btn:hover {
                    color: var(--color-text);
                }
                .faq-editor-item {
                    background: var(--color-bg-light);
                    padding: 1rem;
                    border-radius: var(--radius-md);
                    margin-bottom: 1rem;
                }
            `}</style>
        </div>
    );
};

export default AdminContent;
