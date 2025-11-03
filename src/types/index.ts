export interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
  captcha: string;
}

export interface Demo {
  id: string;
  icon: string;
  title: string;
  description: string;
  detailedDescription?: string;
  url: string;
  maskedUrl?: string;
  buttonText: string;
  category?: string;
  technologies?: string[];
  features?: string[];
  benefits?: string[];
  statistics?: {
    label: string;
    value: string;
  }[];
  useCases?: {
    title: string;
    description: string;
  }[];
  workflow?: string[];
  businessProblems?: string[];
  solutions?: string[];
}

export interface CaptchaData {
  text: string;
  timestamp: number;
}
