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

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: this.headers,
      ...options,
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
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

export const api = new Api({
  baseUrl: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
