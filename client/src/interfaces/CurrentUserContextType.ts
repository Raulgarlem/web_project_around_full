import type { CardData } from './CardData.ts';
import type {
  AvatarFormData,
  CardFormData,
  ProfileFormData,
} from './FormData.ts';
import type { UserData } from './UserData.ts';

export interface CurrentUserContextType {
  currentUser: UserData | null;
  isLoading: boolean;
  handleUpdateUser: (data: ProfileFormData) => Promise<void>;
  handleUpdateAvatar: (data: AvatarFormData) => Promise<void>;
  handleAddPlaceSubmit: (data: CardFormData) => Promise<void>;
  handleConfirmCardDelete: (card: CardData) => Promise<void>;
}
