export type { ApiConfig } from '../interfaces/ApiConfig.ts';
export type { CardData } from '../interfaces/CardData.ts';
export type { CurrentUserContextType } from '../interfaces/CurrentUserContextType.ts';
export type {
  AvatarFormData,
  CardFormData,
  ProfileFormData,
} from '../interfaces/FormData.ts';
export type {
  ModalData,
  ModalData as PopupConfig,
} from '../interfaces/ModalData.ts';
import type { UserData } from '../interfaces/UserData.ts';

export type { UserData };

export interface SignInResponse {
  token: string;
  user: UserData;
}
