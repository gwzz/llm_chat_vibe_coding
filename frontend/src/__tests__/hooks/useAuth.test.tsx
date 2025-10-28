import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { useAuth, AuthProvider } from '../../hooks/useAuth';
import apiClient from '../../services/api';

// Mock the apiClient
jest.mock('../../services/api');

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useAuth', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    
    // Reset all mocks before each test
    jest.resetAllMocks();
  });

  it('should initialize with no user and no token', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    // Note: Loading state may change quickly, so we're not asserting it here
  });

  it('should load user from localStorage on init', async () => {
    // Set up mock token in localStorage
    localStorage.setItem('access_token', 'mock-token');
    
    // Mock the API response
    (apiClient.get as jest.Mock).mockResolvedValue({
      data: {
        id: '1',
        username: 'testuser',
        email: 'test@example.com'
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>
    });

    // Wait for the async operations to complete
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
    });

    expect(result.current.user).toEqual({
      id: '1',
      username: 'testuser',
      email: 'test@example.com'
    });
    expect(result.current.token).toBe('mock-token');
  });

  it('should handle login successfully', async () => {
    // Mock the API response for login
    (apiClient.post as jest.Mock)
      .mockResolvedValueOnce({
        data: { access_token: 'new-token' }
      });
      
    // Mock the API response for fetching user details
    (apiClient.get as jest.Mock)
      .mockResolvedValueOnce({
        data: {
          id: '1',
          username: 'testuser',
          email: 'test@example.com'
        }
      });

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>
    });

    await act(async () => {
      await result.current.login('testuser', 'password123');
    });

    expect(result.current.user).toEqual({
      id: '1',
      username: 'testuser',
      email: 'test@example.com'
    });
    expect(result.current.token).toBe('new-token');
    expect(localStorage.getItem('access_token')).toBe('new-token');
  });

  it('should handle login error with 401 status', async () => {
    // Mock the API error response with 401 status
    (apiClient.post as jest.Mock).mockRejectedValue({
      response: { 
        status: 401,
        data: { detail: 'Invalid credentials' } 
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>
    });

    await expect(
      act(async () => {
        await result.current.login('testuser', 'wrongpassword');
      })
    ).rejects.toThrow('用户名或者密码错误，请重试');

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
  });

  it('should handle logout', async () => {
    // Set up initial state
    localStorage.setItem('access_token', 'mock-token');
    
    // Mock the API response for logout (resolves successfully)
    (apiClient.post as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>
    });

    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(localStorage.getItem('access_token')).toBeNull();
    expect(apiClient.post).toHaveBeenCalledWith('/auth/logout');
  });

  it('should handle registration', async () => {
    // Mock the API responses for registration and subsequent login
    (apiClient.post as jest.Mock)
      .mockResolvedValueOnce({}) // Registration response (empty success)
      .mockResolvedValueOnce({ data: { access_token: 'reg-token' } }); // Login response
    
    // Mock the API response for fetching user details
    (apiClient.get as jest.Mock).mockResolvedValue({
      data: {
        id: '1',
        username: 'newuser',
        email: 'new@example.com'
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>
    });

    await act(async () => {
      await result.current.register('newuser', 'new@example.com', 'password123');
    });

    expect(result.current.user).toEqual({
      id: '1',
      username: 'newuser',
      email: 'new@example.com'
    });
    expect(result.current.token).toBe('reg-token');
    expect(localStorage.getItem('access_token')).toBe('reg-token');
  });
});