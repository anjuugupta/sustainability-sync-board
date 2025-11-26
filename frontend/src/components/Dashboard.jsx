import React, { useState, useEffect } from 'react';
import SyncButton from './SyncButton';
import MetricsTable from './MetricsTable';
import { getMetrics } from '../api';

const Dashboard = () => {
    const [metrics, setMetrics] = useState([]);

    const fetchMetrics = async () => {
        try {
            const data = await getMetrics();
            setMetrics(data);
        } catch (error) {
            console.error("Failed to load metrics", error);
        }
    };

    // Load initial data
    useEffect(() => {
        fetchMetrics();
    }, []);

    return (
        <div className="min-h-screen bg-snow-dark text-white p-8 font-sans">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-snow-accent">
                        Sustainability Sync Board
                    </h1>
                    <p className="text-gray-400">
                        Harmonizing ESG data from disparate sources
                    </p>
                </div>

                {/* Controls */}
                <div className="flex justify-center py-6">
                    <SyncButton onSyncComplete={fetchMetrics} />
                </div>

                {/* Data Display */}
                <MetricsTable data={metrics} />

                {/* Footer */}
                <div className="text-center text-gray-600 text-sm mt-12">
                    Snowkap Skunkworks Prototype
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
