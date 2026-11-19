import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import { validateText } from '../../../../utils/validation.ts';

export default function EditProfile(): React.JSX.Element {
  const { currentUser, handleUpdateUser, isLoading } =
    useContext(CurrentUserContext);
  const [name, setName] = useState(currentUser?.name || '');
  const [description, setDescription] = useState(currentUser?.about || '');
  const [nameError, setNameError] = useState('');
  const [descriptionError, setDescriptionError] = useState('');

  const nameValidationMessage = validateText(name, 'El nombre', 2, 40);
  const descriptionValidationMessage = validateText(
    description,
    'La descripción',
    2,
    200,
  );
  const isFormValid =
    !nameValidationMessage && !descriptionValidationMessage;

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();

    setNameError(nameValidationMessage);
    setDescriptionError(descriptionValidationMessage);

    if (!isFormValid) return;

    void handleUpdateUser({ name, about: description });
  }

  return (
    <form
      className='popup__form'
      id='edit-profile-form'
      name='edit-profile-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          id='profile-name'
          className={`popup__input popup__input_type_name ${
            nameError ? 'popup__input_type_error' : ''
          }`}
          name='name'
          placeholder='Nombre'
          minLength={2}
          maxLength={40}
          required
          type='text'
          value={name}
          aria-describedby='profile-name-error'
          aria-invalid={Boolean(nameError)}
          onChange={(event) => {
            setName(event.target.value);
            setNameError(validateText(event.target.value, 'El nombre', 2, 40));
          }}
        />
        <span
          className={`popup__input-error ${
            nameError ? 'popup__input-error_active' : ''
          }`}
          id='profile-name-error'
          aria-live='polite'
        >
          {nameError}
        </span>
      </label>
      <label className='popup__field'>
        <input
          id='profile-description'
          className={`popup__input popup__input_type_description ${
            descriptionError ? 'popup__input_type_error' : ''
          }`}
          name='description'
          placeholder='Acerca de mí'
          minLength={2}
          maxLength={200}
          required
          type='text'
          value={description}
          aria-describedby='profile-description-error'
          aria-invalid={Boolean(descriptionError)}
          onChange={(event) => {
            setDescription(event.target.value);
            setDescriptionError(
              validateText(event.target.value, 'La descripción', 2, 200),
            );
          }}
        />
        <span
          className={`popup__input-error ${
            descriptionError ? 'popup__input-error_active' : ''
          }`}
          id='profile-description-error'
          aria-live='polite'
        >
          {descriptionError}
        </span>
      </label>
      <button
        className='button popup__button'
        type='submit'
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  );
}
