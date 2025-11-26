import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const syncData = async () => {
    try {
        const response = await axios.post(`${API_BASE_URL}/sync`);
        return response.data;
    } catch (error) {
        console.error("Error syncing data:", error);
        throw error;
    }
};

export const getMetrics = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/metrics`);
        return response.data.data;
    } catch (error) {
        console.error("Error fetching metrics:", error);
        throw error;
    }
};
