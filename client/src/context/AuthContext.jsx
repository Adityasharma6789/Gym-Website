import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('gymToken') || null);
  const [loading, setLoading] = useState(true);

  // Fetch current user details
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await API.get('/users/profile');
      if (res.data && res.data.success) {
        setUser(res.data.data);
      } else {
        logout();
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      setUser(null);
      setLoading(false);
    }
  }, [token]);

  // Login handler
  const login = async (email, password) => {
    try {
      const res = await API.post('/auth/login', { email, password });
      if (res.data && res.data.success) {
        const { token: userToken, name, email: userEmail, _id, role } = res.data.data;
        localStorage.setItem('gymToken', userToken);
        setToken(userToken);
        return { success: true };
      }
      return { success: false, message: 'Invalid credentials' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed. Please try again.',
      };
    }
  };

  // Register handler
  const register = async (name, email, password) => {
    try {
      const res = await API.post('/auth/register', { name, email, password });
      if (res.data && res.data.success) {
        const { token: userToken } = res.data.data;
        localStorage.setItem('gymToken', userToken);
        setToken(userToken);
        return { success: true };
      }
      return { success: false, message: 'Registration failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed. Please try again.',
      };
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('gymToken');
    setToken(null);
    setUser(null);
  };

  // Update profile goals/weight
  const updateProfile = async (profileData) => {
    try {
      const res = await API.put('/users/profile', profileData);
      if (res.data && res.data.success) {
        setUser(res.data.data);
        return { success: true };
      }
      return { success: false, message: 'Update failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Update failed',
      };
    }
  };

  // Book a trainer
  const bookTrainer = async (trainerId) => {
    try {
      const res = await API.post('/users/book-trainer', { trainerId });
      if (res.data && res.data.success) {
        setUser(res.data.data);
        return { success: true, message: res.data.message };
      }
      return { success: false, message: 'Trainer booking failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Trainer booking failed',
      };
    }
  };

  // Subscribe to a gym membership plan
  const subscribePlan = async (planName, price, billingPeriod) => {
    try {
      const res = await API.post('/membership/subscribe', { planName, price, billingPeriod });
      if (res.data && res.data.success) {
        // Fetch profile to reload full populated user details
        await fetchProfile();
        return { success: true, message: res.data.message };
      }
      return { success: false, message: 'Subscription failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Subscription failed',
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        fetchProfile,
        updateProfile,
        bookTrainer,
        subscribePlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
