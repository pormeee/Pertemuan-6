import axios from 'axios';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logout } from './authService';

const api = axios.create({
    baseURL: Constants.expoConfig?.extra?.apiBaseUrl,
    headers: {
        'X-Api-Key': '3e857f31c70b495bb0237eb7d3d95713',
    },
});

// Request Interceptor — tambah token otomatis
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor — handle 401
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
        // Redirect ke login
        logout();
    }
    return Promise.reject(error);
 }
);
export default api;