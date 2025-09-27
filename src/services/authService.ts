// src/services/authService.ts
import axios from 'axios';

export const loginRequest = async (email: string, password: string) => {
  const url = 'https://reqres.in/api/login';
  const payload = { email, password };
  console.log('[authService] loginRequest ->', { url, payload });

  try {
    const resp = await axios.post(url, payload, {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json','x-api-key': 'reqres-free-v1'},
      timeout: 15000,
    });
    console.log('[authService] login success', { status: resp.status, data: resp.data, headers: resp.headers });
    return resp.data; // { token }
  } catch (err: any) {
    console.error('[authService] login error raw ->', err);
    if (err.response) {
      console.error('[authService] error.response.status', err.response.status);
      console.error('[authService] error.response.data', err.response.data);
      console.error('[authService] error.response.headers', err.response.headers);
      const status = err.response.status;
      const serverData = err.response.data;
      const serverMsg = serverData?.error || serverData?.message || JSON.stringify(serverData);
      throw new Error(`Login failed (${status}): ${serverMsg}`);
    }
    if (err.request) {
      console.error('[authService] error.request', err.request);
      throw new Error('No response received from server (network or proxy issue)');
    }
    throw new Error(err.message || 'Unknown network error');
  }
};
