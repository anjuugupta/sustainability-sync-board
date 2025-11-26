/**
 * Normalizes a raw data record into a standardized format.
/**
 * Normalizes a raw data record into a standardized format.
 * @param {Object} rawData - The raw JSON object from a source.
 * @param {string} sourceName - The name of the source system.
 * @returns {Object|null} - The normalized object or null if no valid metric found.
 */
function normalizeData(rawData, sourceName) {
    const keys = Object.keys(rawData);
    const results = [];

    for (const key of keys) {
        const lowerKey = key.toLowerCase();
        let metricName = null;
        let value = rawData[key];
        let unit = 'tonnes'; // Default target unit

        // 1. Detect Metric Name
        if (lowerKey.includes('scope_1') || lowerKey.includes('scope1') || lowerKey.includes('direct_emission')) {
            metricName = 'Scope 1 Emissions';
        } else if (lowerKey.includes('scope_2') || lowerKey.includes('scope2') || lowerKey.includes('indirect_emission')) {
            metricName = 'Scope 2 Emissions';
        } else if (lowerKey.includes('scope_3') || lowerKey.includes('scope3')) {
            metricName = 'Scope 3 Emissions';
        }

        if (metricName) {
            // 2. Detect Unit & Convert
            // If the key implies kg, convert to tonnes
            if (lowerKey.includes('_kg') || lowerKey.includes('kg')) {
                value = value / 1000.0;
            }
            // If the key implies tonnes (or default), keep as is.
            // We assume the value is a number.

            results.push({
                metric_name: metricName,
                value: parseFloat(value),
                unit: unit,
                source_system: sourceName,
                original_value: parseFloat(rawData[key])
            });
        }
    }
    return results;
}

module.exports = { normalizeData };
