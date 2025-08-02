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

export const questionService = {
    async getQuestions(filters = {}) {
        try {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    params.append(key, value);
                }
            });

            const response = await api.get(`/questions?${params.toString()}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch questions');
        }
    },

    async getQuestionById(id) {
        try {
            const response = await api.get(`/questions/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch question');
        }
    },

    async getQuestionsBySubject(subject, filters = {}) {
        try {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    params.append(key, value);
                }
            });

            const response = await api.get(`/questions/subject/${subject}?${params.toString()}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch questions by subject');
        }
    },

    async getSubjects() {
        try {
            const response = await api.get('/questions/subjects/list');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch subjects');
        }
    },

    async getQuestionStats() {
        try {
            const response = await api.get('/questions/stats/overview');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch question statistics');
        }
    },

    async getRandomQuestions(filters = {}) {
        try {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    params.append(key, value);
                }
            });

            const response = await api.get(`/questions/random/practice?${params.toString()}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to fetch random questions');
        }
    }
}; 