// src/contexts/AuthContext.jsx (Naya code)

import { createContext, useContext, useState } from 'react';

// 1. Context waise hi banayein
const AuthContext = createContext({});

// 2. useAuth hook waise hi rakhein
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// 3. Provider ko "Mock" (fake) data ke saath set karein
export const AuthProvider = ({ children }) => {
  
  // Hum fake data se shuru karenge taaki app login dikhe
  const [user, setUser] = useState({ id: '123', email: 'test@example.com' });
  const [profile, setProfile] = useState({ fullName: 'Test User', username: 'testuser' });
  const [loading, setLoading] = useState(false); // Loading ko false kar dein

  // Saare Supabase functions ko dummy functions se badal dein
  
  const signUp = async (email, password) => {
    console.log('Mock signUp called with:', email);
    // Fake user bana kar return kar dein
    const fakeUser = { id: '456', email: email };
    setUser(fakeUser);
    setProfile({ fullName: 'New User', username: 'newuser' });
    return { data: { user: fakeUser }, error: null };
  };

  const signIn = async (email, password) => {
    console.log('Mock signIn called with:', email);
    // Fake login
    const fakeUser = { id: '123', email: email };
    setUser(fakeUser);
    setProfile({ fullName: 'Test User', username: 'testuser' });
    return { data: { user: fakeUser }, error: null };
  };

  const signOut = async () => {
    console.log('Mock signOut called');
    // Fake logout
    setUser(null);
    setProfile(null);
    return { error: null };
  };

  const updateProfile = async (updates) => {
    console.log('Mock updateProfile called with:', updates);
    // Fake profile update
    setProfile((prev) => ({ ...prev, ...updates }));
    return { data: { ...profile, ...updates }, error: null };
  };

  // 4. Value object ko provide karein
  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};