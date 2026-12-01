import type { SignInResponse, UserData } from '../types/types.ts';
import api from './api.ts';

export function register(email: string, password: string): Promise<UserData> {
  return api.request<UserData>('/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function authorize(email: string, password: string): Promise<SignInResponse> {
  return api.request<SignInResponse>('/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}
