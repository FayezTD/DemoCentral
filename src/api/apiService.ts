import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AuthResponse, LoginCredentials } from '@/types';
import { getStoredToken, removeStoredToken, setStoredToken } from '@/utils/helpers';

const BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}` 
  : "https://dev.nasiwak-training.thirdeyedata.ai";

class ApiService {
  private api: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = BASE_URL;
    
    this.api = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        const token = getStoredToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          removeStoredToken();
          window.location.href = '/login';
          return Promise.reject(error);
        }

        return Promise.reject(error);
      }
    );
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response: AxiosResponse = await this.api.post(
        '/auth/login/',
        {
          email: credentials.email,
          password: credentials.password
        }
      );
      
      // Handle the response structure from your API
      if (response.data && response.data.data) {
        const tokenData = response.data.data;
        const token = tokenData.token || tokenData.access_token;
        
        if (token) {
          setStoredToken(token);
          
          return {
            success: true,
            message: 'Login successful',
            token: token,
            user: {
              id: tokenData.user_id || '1',
              email: credentials.email,
              name: tokenData.name || credentials.email.split('@')[0],
            }
          };
        }
      }
      
      return {
        success: false,
        message: 'Invalid response from server',
      };
    } catch (error: any) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.response?.data?.detail || error.response?.data?.message || 'Login failed. Please try again.',
      };
    }
  }

  async logout(): Promise<void> {
    try {
      await this.api.post('/auth/logout/');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeStoredToken();
    }
  }

  async verifyToken(): Promise<boolean> {
    const token = getStoredToken();
    if (!token) return false;
    
    try {
      const response = await this.api.get('/auth/verify/');
      return response.data.valid === true || response.status === 200;
    } catch (error) {
      return false;
    }
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.post<T>(url, data, config);
    return response.data;
  }
}

export default new ApiService();
