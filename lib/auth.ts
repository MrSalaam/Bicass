import axiosInstance from './axios';

// Define types locally since we don't have a shared types file yet
export interface User {
    id: number;
    email: string;
    name: string;
    role: string;
    avatar: string;
}

export interface AuthTokens {
    access_token: string;
    refresh_token: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export const authService = {
    async login(credentials: LoginCredentials): Promise<AuthTokens> {
        const response = await axiosInstance.post('/auth/login', credentials);
        return response.data;
    },

    async getProfile(): Promise<User> {
        const response = await axiosInstance.get('/auth/profile');
        return response.data;
    },

    logout() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
    },
};
