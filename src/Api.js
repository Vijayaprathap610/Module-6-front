export const API = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const authHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};
