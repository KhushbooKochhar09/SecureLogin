// src/services/api.ts
import axios from 'axios';
import EncryptedStorage from 'react-native-encrypted-storage';
import type { InternalAxiosRequestConfig } from 'axios';

export const TOKEN_KEY = 'user_token_v1';

const API = axios.create({
  baseURL: 'https://reqres.in/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});


API.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await EncryptedStorage.getItem(TOKEN_KEY);
      if (token) {
        // Read existing headers as a plain record (may be AxiosHeaders or object)
        const existing = (config.headers as Record<string, string> | undefined) ?? {};

        // Build a plain record merging existing headers and Authorization
        const merged: Record<string, string> = {
          // copy existing header key/values (string-string)
          ...(existing as Record<string, string>),
          Authorization: `Bearer ${token}`,
        };

        // Cast merged back into the Axios internal headers type
        config.headers = merged as unknown as InternalAxiosRequestConfig['headers'];
      }
    } catch (e) {
      // don't block the request if reading the token fails
      console.warn('Failed to read token for request interceptor', e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
