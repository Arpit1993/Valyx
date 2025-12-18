import axios from 'axios';
import { API_BASE_URL } from '../constants/apiConstants';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        // Add auth token if needed logic here
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle global errors here (e.g. 401 redirect)
        return Promise.reject(error);
    }
);

export default axiosInstance;
