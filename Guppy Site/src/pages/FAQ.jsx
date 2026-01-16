import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

const FAQ = () => {
    const [faqs, setFaqs] = useState([]);

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data && data.faq) {
            setFaqs(data.faq);
        }
    }, []);

    return (
        <div className="container">
            <div className="info-section">
                <h1 className="section-title">Frequently Asked Questions</h1>

                <div className="faq-grid">
                    {faqs.length === 0 ? (
                        <p className="text-center">No FAQ gathered yet.</p>
                    ) : (
                        faqs.map((item, index) => (
                            <div key={index} className="faq-card">
                                <h3 className="faq-question">{item.q}</h3>
                                <p className="faq-answer">{item.a}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <style>{`
                .faq-grid {
                    display: grid;
                    gap: 1.5rem;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .faq-card {
                    background: var(--color-surface);
                    padding: 1.5rem;
                    border-radius: var(--radius-lg);
                    border: 1px solid var(--color-border);
                }
                .faq-question {
                    color: var(--color-primary);
                    margin-bottom: 0.5rem;
                    font-size: 1.1rem;
                }
                .faq-answer {
                    color: var(--color-text-secondary);
                }
            `}</style>
        </div>
    );
};

export default FAQ;
