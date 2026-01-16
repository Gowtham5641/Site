import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

const Policies = () => {
    const [policy, setPolicy] = useState('');

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data && data.returnPolicy) {
            setPolicy(data.returnPolicy);
        }
    }, []);

    return (
        <div className="container">
            <div className="info-section">
                <h1 className="section-title">Store Policies</h1>
                <p className="section-subtitle">Shipping, Returns & Guarantees</p>

                <div className="policy-content">
                    <div style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>
                        {policy || "Policy content loading..."}
                    </div>
                </div>
            </div>
            <style>{`
                .policy-content {
                    background: var(--color-surface);
                    padding: 2rem;
                    border-radius: var(--radius-lg);
                    border: 1px solid var(--color-border);
                    max-width: 800px;
                    margin: 0 auto;
                }
            `}</style>
        </div>
    );
};

export default Policies;
