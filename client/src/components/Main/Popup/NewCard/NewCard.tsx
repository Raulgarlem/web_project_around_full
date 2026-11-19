import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import { validateText, validateUrl } from '../../../../utils/validation.ts';

export default function NewCard(): React.JSX.Element {
  const { handleAddPlaceSubmit, isLoading } = useContext(CurrentUserContext);
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const [nameError, setNameError] = useState('');
  const [linkError, setLinkError] = useState('');

  const nameValidationMessage = validateText(name, 'El título', 2, 30);
  const linkValidationMessage = validateUrl(link);
  const isFormValid = !nameValidationMessage && !linkValidationMessage;

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();

    setNameError(nameValidationMessage);
    setLinkError(linkValidationMessage);

    if (!isFormValid) return;

    void handleAddPlaceSubmit({ name, link });
  }

  return (
    <form
      className='popup__form'
      id='new-card-form'
      name='new-card-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          id='card-name'
          className={`popup__input popup__input_type_card-name ${
            nameError ? 'popup__input_type_error' : ''
          }`}
          name='name'
          placeholder='Título'
          minLength={2}
          maxLength={30}
          required
          type='text'
          value={name}
          aria-describedby='card-name-error'
          aria-invalid={Boolean(nameError)}
          onChange={(event) => {
            setName(event.target.value);
            setNameError(validateText(event.target.value, 'El título', 2, 30));
          }}
        />
        <span
          className={`popup__input-error ${
            nameError ? 'popup__input-error_active' : ''
          }`}
          id='card-name-error'
          aria-live='polite'
        >
          {nameError}
        </span>
      </label>
      <label className='popup__field'>
        <input
          id='card-url'
          className={`popup__input popup__input_type_url ${
            linkError ? 'popup__input_type_error' : ''
          }`}
          name='link'
          placeholder='Enlace de la imagen'
          required
          type='url'
          value={link}
          aria-describedby='card-url-error'
          aria-invalid={Boolean(linkError)}
          onChange={(event) => {
            setLink(event.target.value);
            setLinkError(validateUrl(event.target.value));
          }}
        />
        <span
          className={`popup__input-error ${
            linkError ? 'popup__input-error_active' : ''
          }`}
          id='card-url-error'
          aria-live='polite'
        >
          {linkError}
        </span>
      </label>
      <button
        className='button popup__button'
        type='submit'
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? 'Creando...' : 'Crear'}
      </button>
    </form>
  );
}
