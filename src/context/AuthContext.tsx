// src/context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import EncryptedStorage from 'react-native-encrypted-storage';
import { loginRequest } from '../services/authService';
import { AuthContextType } from '../types';
import LoadingScreen from '../components/LoadingScreen';

const TOKEN_KEY = 'user_token_v1';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // New: store the user's email so Home screen can display a friendly name
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    // Try restore token (and optionally email) on app start
    const restore = async () => {
      try {
        const t = await EncryptedStorage.getItem(TOKEN_KEY);
        if (t) {
          setToken(t);
        }
      } catch (e) {
        console.warn('Failed to restore token', e);
      } finally {
        setIsLoading(false);
      }
    };
    restore();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const data = await loginRequest(email, password);
      if (data?.token) {
        await EncryptedStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);

        // store email in state so UI can show username
        setUserEmail(email);
      } else {
        throw new Error('No token received from login endpoint');
      }
    } catch (err: any) {
      const message = err?.message || 'Login failed';
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setIsLoading(true);
      await EncryptedStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setUserEmail(null);
    } catch (e) {
      console.warn('Error during signOut', e);
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType & { userEmail?: string | null } = {
    token,
    isLoading,
    userEmail,
    signIn,
    signOut,
  };

  if (isLoading) return <LoadingScreen />;

  return <AuthContext.Provider value={value as AuthContextType}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx as AuthContextType & { userEmail?: string | null };
};
