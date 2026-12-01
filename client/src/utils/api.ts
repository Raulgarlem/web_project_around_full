import type {
  ApiConfig,
  AvatarFormData,
  CardData,
  CardFormData,
  ProfileFormData,
  UserData,
} from '../types/types.ts';

class Api {
  private readonly baseUrl: string;
  private readonly headers: HeadersInit;

  constructor({ baseUrl, headers }: ApiConfig) {
    this.baseUrl = baseUrl;
    this.headers = headers;
  }

  public async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const headers = new Headers(this.headers);
    new Headers(options.headers).forEach((value, name) => headers.set(name, value));

    if (endpoint !== '/signup' && endpoint !== '/signin') {
      const token = localStorage.getItem('jwt');
      if (token) headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null) as { message?: string } | null;
      throw new Error(body?.message || `Error ${response.status}: ${response.statusText}`);
    }

    if (response.status === 204) return undefined as T;

    return response.json() as Promise<T>;
  }

  public async getUserInfo(): Promise<UserData> {
    return await this.request<UserData>('/users/me');
  }

  public async getInitialCards(): Promise<CardData[]> {
    return await this.request<CardData[]>('/cards');
  }

  public async updateUserInfo(data: ProfileFormData): Promise<UserData> {
    return await this.request<UserData>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  public async addCard(data: CardFormData): Promise<CardData> {
    return await this.request<CardData>('/cards', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async updateAvatar(data: AvatarFormData): Promise<UserData> {
    return await this.request<UserData>('/users/me/avatar', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  public async deleteCard(cardId: string): Promise<void> {
    await this.request<unknown>(`/cards/${cardId}`, {
      method: 'DELETE',
    });
  }

  public async addLike(cardId: string): Promise<CardData> {
    return await this.request<CardData>(`/cards/${cardId}/likes`, {
      method: 'PUT',
    });
  }

  public async removeLike(cardId: string): Promise<CardData> {
    return await this.request<CardData>(`/cards/${cardId}/likes`, {
      method: 'DELETE',
    });
  }

  public async changeLikeCardStatus(
    cardId: string,
    isLiked: boolean,
  ): Promise<CardData> {
    return await this.request<CardData>(`/cards/${cardId}/likes`, {
      method: isLiked ? 'PUT' : 'DELETE',
    });
  }
}

const apiUrl = import.meta.env.VITE_API_URL?.trim();
if (!apiUrl) throw new Error('VITE_API_URL no está configurada');

export const api = new Api({
  baseUrl: apiUrl.replace(/\/+$/, ''),
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
