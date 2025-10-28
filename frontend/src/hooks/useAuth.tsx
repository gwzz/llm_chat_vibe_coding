'use client';

// Authentication hook for managing user session
import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import apiClient from '../services/api';

interface User {
  id: string;
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  register: (username: string, email: string, password: string) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if token exists in localStorage on initial load
    const storedToken = localStorage.getItem('access_token');
    if (storedToken) {
      setToken(storedToken);
      // Optionally fetch user details here
      fetchUserDetails(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserDetails = async (storedToken: string) => {
    try {
      // Fetch user details from the API
      const response = await apiClient.get('/auth/me');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user details:', error);
      localStorage.removeItem('access_token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username: string, password: string) => {
    try {
      // Call the actual login API
      // Convert to form data for OAuth2PasswordRequestForm
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);
      
      const response = await apiClient.post('/auth/login', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        }
      });
      
      const { access_token } = response.data;
      
      localStorage.setItem('access_token', access_token);
      setToken(access_token);
      
      // Get user details after login
      const userResponse = await apiClient.get('/auth/me');
      setUser(userResponse.data);
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.response) {
        // For 401 errors, show a user-friendly message
        if (error.response.status === 401) {
          throw new Error('用户名或者密码错误，请重试');
        }
        throw new Error(error.response.data.detail || 'Login failed');
      } else {
        throw new Error('Network error. Please try again.');
      }
    }
  };

  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/register', {
        username,
        email,
        password
      });
      
      // Registration successful, now login
      console.log('Registration successful:', response.data);
      await login(username, password);
    } catch (error: any) {
      console.error('Registration error:', error);
      if (error.response) {
        throw new Error(error.response.data.detail || 'Registration failed');
      } else {
        throw new Error('Network error. Please try again.');
      }
    }
  };

  const logout = async () => {
    try {
      // Call the logout API
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if API call fails, we should clear the local state
    } finally {
      localStorage.removeItem('access_token');
      setToken(null);
      setUser(null);
    }
  };

  const value = {
    user,
    token,
    login,
    logout,
    register,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};