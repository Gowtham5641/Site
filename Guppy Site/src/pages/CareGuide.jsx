import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';

const CareGuide = () => {
    const [content, setContent] = useState('');

    useEffect(() => {
        const data = storage.getItem('guppy_content');
        if (data && data.careGuide) {
            setContent(data.careGuide);
        }
    }, []);

    // Simple markdown-to-html parser for basic formatting
    const renderContent = (text) => {
        if (!text) return null;
        return text.split('\n').map((line, index) => {
            if (line.startsWith('**') && line.endsWith('**')) { // Bold headers logic simplification
                return <h3 key={index} className="care-header">{line.replace(/\*\*/g, '')}</h3>;
            }
            if (line.startsWith('- ')) {
                return <li key={index} className="care-item">{line.substring(2)}</li>;
            }
            return <p key={index}>{line}</p>;
        });
    };

    return (
        <div className="container">
            <div className="info-section">
                <h1 className="section-title">Fish Care Guide</h1>
                <p className="section-subtitle">Expert tips to keep your aquatic friends happy and healthy</p>

                <div className="care-content-card">
                    <div className="care-text">
                        {/* More robust Markdown rendering would go here, using simple replacement for now */}
                        <div style={{ whiteSpace: 'pre-line' }}>
                            {content || "Care guide content not available."}
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .care-content-card {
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

export default CareGuide;
