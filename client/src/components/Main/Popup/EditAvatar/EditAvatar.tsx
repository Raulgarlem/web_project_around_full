import { useContext, useRef, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import { validateUrl } from '../../../../utils/validation.ts';

export default function EditAvatar(): React.JSX.Element {
  const { handleUpdateAvatar, isLoading } = useContext(CurrentUserContext);
  const avatarRef = useRef<HTMLInputElement>(null);
  const [avatarError, setAvatarError] = useState('');
  const [isAvatarValid, setIsAvatarValid] = useState(false);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!avatarRef.current) return;

    const validationMessage = validateUrl(avatarRef.current.value);
    setAvatarError(validationMessage);
    setIsAvatarValid(!validationMessage);

    if (validationMessage) return;

    void handleUpdateAvatar({ avatar: avatarRef.current.value });
  }

  return (
    <form
      className='popup__form'
      id='edit-avatar-form'
      name='edit-avatar-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          id='profile-avatar'
          className={`popup__input popup__input_type_avatar ${
            avatarError ? 'popup__input_type_error' : ''
          }`}
          name='avatar'
          placeholder='Enlace de la imagen'
          required
          type='url'
          ref={avatarRef}
          aria-describedby='profile-avatar-error'
          aria-invalid={Boolean(avatarError)}
          onChange={(event) => {
            const validationMessage = validateUrl(event.target.value);
            setAvatarError(validationMessage);
            setIsAvatarValid(!validationMessage);
          }}
        />
        <span
          className={`popup__input-error ${
            avatarError ? 'popup__input-error_active' : ''
          }`}
          id='profile-avatar-error'
          aria-live='polite'
        >
          {avatarError}
        </span>
      </label>
      <button
        className='button popup__button'
        type='submit'
        disabled={!isAvatarValid || isLoading}
      >
        {isLoading ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  );
}
