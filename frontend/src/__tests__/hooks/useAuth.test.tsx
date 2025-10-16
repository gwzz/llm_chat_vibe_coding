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

// Mock window.location
delete (window as any).location;
(window as any).location = {
  href: '',
  assign: jest.fn(),
  replace: jest.fn(),
};

describe('useAuth', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('should initialize with no user and no token', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.loading).toBe(true);
  });

  it('should load user from localStorage on init', async () => {
    // Set up mock token in localStorage
    localStorage.setItem('access_token', 'mock-token');
    
    // Mock the API response
    (apiClient.get as jest.Mock).mockResolvedValueOnce({
      data: {
        id: '1',
        username: 'testuser',
        email: 'test@example.com'
      }
    });

    const { result, waitForNextUpdate } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    // Wait for the effect to complete
    await waitForNextUpdate();

    expect(result.current.user).toEqual({
      id: '1',
      username: 'testuser',
      email: 'test@example.com'
    });
    expect(result.current.token).toBe('mock-token');
    expect(result.current.loading).toBe(false);
  });

  it('should handle login successfully', async () => {
    // Mock the API response
    (apiClient.post as jest.Mock).mockResolvedValueOnce({
      data: { access_token: 'new-token' }
    });
    
    (apiClient.get as jest.Mock).mockResolvedValueOnce({
      data: {
        id: '1',
        username: 'testuser',
        email: 'test@example.com'
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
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

  it('should handle login error', async () => {
    // Mock the API error response
    (apiClient.post as jest.Mock).mockRejectedValueOnce({
      response: { data: { detail: 'Invalid credentials' } }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    await expect(act(async () => {
      await result.current.login('testuser', 'wrongpassword');
    })).rejects.toThrow('Invalid credentials');

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
  });

  it('should handle logout', async () => {
    // Set up initial state
    localStorage.setItem('access_token', 'mock-token');
    
    (apiClient.post as jest.Mock).mockResolvedValueOnce({});

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });

    // Wait for initialization
    await act(async () => {
      // Just wait for any pending effects
    });

    // Perform logout
    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(localStorage.getItem('access_token')).toBeNull();
    expect(apiClient.post).toHaveBeenCalledWith('/auth/logout');
  });

  it('should handle registration', async () => {
    // Mock the API responses
    (apiClient.post as jest.Mock)
      .mockResolvedValueOnce({}) // Registration response
      .mockResolvedValueOnce({ data: { access_token: 'reg-token' } }); // Login response
    
    (apiClient.get as jest.Mock).mockResolvedValueOnce({
      data: {
        id: '1',
        username: 'newuser',
        email: 'new@example.com'
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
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
