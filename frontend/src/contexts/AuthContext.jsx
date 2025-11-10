import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext({});

// API client
const apiClient = axios.create({
  baseURL: 'http://localhost:4000/api',
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const loadUserOnMount = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        try {
          const res = await apiClient.get('/auth/me');
          
          setUser(res.data.user);
          setProfile(res.data.user);

        } catch (err) {
          console.error('Token validation failed:', err.message);
          localStorage.removeItem('token');
          delete apiClient.defaults.headers.common['Authorization'];
        }
      }
      setLoading(false);
    };

    loadUserOnMount();
  }, []);

  const signUp = async (email, password, username, fullName) => {
    try {
      const res = await apiClient.post('/auth/register', {
        username,
        fullName,
        email,
        password,
      });

      const { token, user: userData } = res.data;
      localStorage.setItem('token', token);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      setUser(userData);
      setProfile(userData);

      return { error: null }; // Success

    } catch (err) {
      const message = err.response?.data?.message || err.message;
      return { error: { message } };
    }
  };

  const signIn = async (email, password) => {
    try {
      const res = await apiClient.post('/auth/login', {
        email,
        password,
      });

      const { token, user: userData } = res.data;
      localStorage.setItem('token', token);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(userData);
      setProfile(userData);

      return { error: null };

    } catch (err) {
      const message = err.response?.data?.message || err.message;
      console.error('Sign in error:', message);
      return { error: { message } };
    }
  };

  const signOut = async () => {
    console.log('Mock signOut called');
    localStorage.removeItem('token');
    setUser(null);
    setProfile(null);
    delete apiClient.defaults.headers.common['Authorization'];
    return { error: null };
  };

  const updateProfile = async (updates) => {
    console.log('TODO: updateProfile called with:', updates);
    return { data: profile, error: null };
  };

  const value = {
    user,
    profile,
    loading, 
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};