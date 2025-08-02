import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const progressService = {
    async submitAnswer(answerData) {
        try {
            const response = await api.post('/progress/submit', answerData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to submit answer');
        }
    },

    async getUserProgress(userId = null, filters = {}) {
        try {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    params.append(key, value);
                }
            });

            const url = userId ? `/progress/user/${userId}?${params.toString()}` : `/progress/user?${params.toString()}`;
            const response = await api.get(url);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch user progress');
        }
    },

    async getUserStats(userId = null) {
        try {
            const url = userId ? `/progress/stats/${userId}` : '/progress/stats';
            const response = await api.get(url);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch user statistics');
        }
    },

    async getSessionProgress(sessionId) {
        try {
            const response = await api.get(`/progress/session/${sessionId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch session progress');
        }
    },

    async testProgressData() {
        try {
            const response = await api.get('/progress/test');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to test progress data');
        }
    }
}; 