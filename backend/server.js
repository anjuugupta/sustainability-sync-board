const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const db = require('./database');
const { normalizeData } = require('./normalizer');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Helper to read JSON file
const readJsonFile = (filename) => {
    const filePath = path.join(__dirname, '../data', filename);
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error(`Error reading ${filename}:`, err);
        return {};
    }
};

// Sync Endpoint
app.post('/api/sync', (req, res) => {
    console.log("Starting sync process...");

    const sources = [
        { file: 'erp_data.json', name: 'ERP System' },
        { file: 'supplier_data.json', name: 'Supplier Portal' },
        { file: 'iot_data.json', name: 'IoT Sensor' }
    ];

    let processedCount = 0;
    let errors = [];

    // Clear existing data for this POC to avoid duplicates on multiple syncs
    db.run("DELETE FROM sustainability_metrics", [], (err) => {
        if (err) console.error("Error clearing table:", err);

        sources.forEach(source => {
            const rawData = readJsonFile(source.file);
            const normalizedMetrics = normalizeData(rawData, source.name);

            if (normalizedMetrics && normalizedMetrics.length > 0) {
                const stmt = db.prepare(`INSERT INTO sustainability_metrics (metric_name, value, unit, source_system, original_value) VALUES (?, ?, ?, ?, ?)`);

                normalizedMetrics.forEach(metric => {
                    stmt.run(metric.metric_name, metric.value, metric.unit, metric.source_system, metric.original_value, (err) => {
                        if (err) {
                            console.error(`Error inserting data from ${source.name}:`, err);
                            errors.push(err.message);
                        }
                    });
                    processedCount++;
                });

                stmt.finalize();
            } else {
                console.warn(`Could not normalize data from ${source.name}`);
            }
        });

        // Give a slight delay for DB ops to finish (simple approach for POC)
        setTimeout(() => {
            res.json({
                message: `Sync completed. Processed ${processedCount} sources.`,
                errors: errors.length > 0 ? errors : undefined
            });
        }, 500);
    });
});

// Get Data Endpoint
app.get('/api/metrics', (req, res) => {
    db.all("SELECT * FROM sustainability_metrics ORDER BY id DESC", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
