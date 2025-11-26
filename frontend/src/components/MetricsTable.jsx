import React from 'react';

const MetricsTable = ({ data }) => {
    if (!data || data.length === 0) {
        return (
            <div className="text-center text-gray-400 py-10 bg-snow-card rounded-xl border border-gray-700">
                No data available. Click "Sync Data" to fetch.
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-700 shadow-2xl bg-snow-card">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-800 text-gray-300 uppercase text-xs tracking-wider">
                        <th className="p-4 font-semibold">Metric Name</th>
                        <th className="p-4 font-semibold">Value (Tonnes)</th>
                        <th className="p-4 font-semibold">Source System</th>
                        <th className="p-4 font-semibold">Synced At</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                    {data.map((row) => (
                        <tr key={row.id} className="hover:bg-gray-700/50 transition-colors">
                            <td className="p-4 font-medium text-white">{row.metric_name}</td>
                            <td className="p-4 text-snow-accent font-bold">{row.value.toFixed(2)}</td>
                            <td className="p-4 text-gray-400">
                                <span className="px-2 py-1 rounded bg-gray-800 border border-gray-600 text-xs">
                                    {row.source_system}
                                </span>
                            </td>
                            <td className="p-4 text-gray-500 text-sm">
                                {new Date(row.synced_at).toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MetricsTable;
