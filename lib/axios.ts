import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://api.escuelajs.co/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - Add token to requests
axiosInstance.interceptors.request.use(
    (config) => {
        // Check if we are in the browser environment
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('access_token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - Handle token refresh
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refresh_token');

                if (!refreshToken) {
                    throw new Error('No refresh token available');
                }

                const response = await axios.post('https://api.escuelajs.co/api/v1/auth/refresh-token', {
                    refreshToken,
                });

                const { access_token, refresh_token } = response.data;

                localStorage.setItem('access_token', access_token);
                // Some APIs return a new refresh token, some don't. Platzi usually does.
                if (refresh_token) {
                    localStorage.setItem('refresh_token', refresh_token);
                }

                originalRequest.headers.Authorization = `Bearer ${access_token}`;
                return axiosInstance(originalRequest);
            } catch (refreshError) {
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
