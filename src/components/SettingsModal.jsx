import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { getScriptUrl, saveScriptUrl } from '../services/googleSheetsService';

const SettingsModal = ({ isOpen, onClose }) => {
    const [url, setUrl] = useState(() => getScriptUrl() || '');

    const handleSave = () => {
        saveScriptUrl(url);
        onClose();
        alert('Settings saved!');
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)'
        }}>
            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '500px', margin: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2>Settings</h2>
                    <button onClick={onClose} className="icon-btn" title="Close">
                        <X size={24} />
                    </button>
                </div>

                <div className="form-group">
                    <label htmlFor="scriptUrl">Google Apps Script Web App URL</label>
                    <input
                        type="text"
                        id="scriptUrl"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://script.google.com/macros/s/..."
                    />
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        Deploy the provided Google Apps Script as a Web App and paste the URL here to enable auto-sync.
                    </p>
                </div>

                <button onClick={handleSave} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <Save size={18} />
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default SettingsModal;
