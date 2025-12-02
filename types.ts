export interface User {
  email: string;
  name: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface AuthFormData {
  email: string;
  password: string;
  rememberMe: boolean;
  name?: string;
  confirmPassword?: string;
}