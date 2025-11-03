import { STORAGE_KEYS } from './constants';

export const generateDemoUrl = (port: string, token?: string): string => {
  const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost';
  const baseUrl = `${BASE_URL}:${port}`;
  return token ? `${baseUrl}?token=${token}` : baseUrl;
};

export const maskUrl = (originalUrl: string, demoName: string): string => {
  const hash = btoa(originalUrl).substring(0, 8);
  const encodedName = encodeURIComponent(demoName.replace(/\s+/g, '_'));
  return `/demo/${encodedName}?session=${hash}&type=ai_solution&v=2.1`;
};

export const getStoredToken = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
};

export const setStoredToken = (token: string): void => {
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
};

export const removeStoredToken = (): void => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
};

export const getStoredUser = (): any | null => {
  const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
  return userData ? JSON.parse(userData) : null;
};

export const setStoredUser = (user: any): void => {
  localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
};

export const generateCaptcha = (): string => {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  const numbers = '23456789';
  
  const letterCount = Math.floor(Math.random() * 3) + 2; // 2-4 letters
  const numberCount = 6 - letterCount;
  
  let captchaChars: string[] = [];
  
  for (let i = 0; i < letterCount; i++) {
    captchaChars.push(letters[Math.floor(Math.random() * letters.length)]);
  }
  
  for (let i = 0; i < numberCount; i++) {
    captchaChars.push(numbers[Math.floor(Math.random() * numbers.length)]);
  }
  
  // Shuffle the array
  captchaChars = captchaChars.sort(() => Math.random() - 0.5);
  
  return captchaChars.join('');
};
