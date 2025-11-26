import React, { useState } from 'react';
import { syncData } from '../api';

const SyncButton = ({ onSyncComplete }) => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSync = async () => {
        setLoading(true);
        setMessage(null);
        try {
            const result = await syncData();
            setMessage({ type: 'success', text: result.message });
            if (onSyncComplete) onSyncComplete();
        } catch (error) {
            setMessage({ type: 'error', text: 'Sync failed. Check console.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <button
                onClick={handleSync}
                disabled={loading}
                className={`
                    px-8 py-3 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg
                    ${loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-gradient-to-r from-snow-accent to-blue-600 hover:from-blue-400 hover:to-blue-700 text-white'}
                `}
            >
                {loading ? (
                    <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Syncing...
                    </span>
                ) : 'Sync Data'}
            </button>

            {message && (
                <div className={`text-sm font-medium ${message.type === 'success' ? 'text-snow-success' : 'text-red-500'}`}>
                    {message.text}
                </div>
            )}
        </div>
    );
};

export default SyncButton;
