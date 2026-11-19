import { useContext } from 'react';
import CurrentUserContext from '../../contexts/CurrentUserContext';
import type { CardData, PopupConfig } from '../../types/types.ts';
import Card from './Card/Card';
import Popup from './Popup/Popup';
import EditAvatar from './Popup/EditAvatar/EditAvatar';
import EditProfile from './Popup/EditProfile/EditProfile';
import NewCard from './Popup/NewCard/NewCard';

type MainProps = {
  cards: CardData[];
  popup: PopupConfig | null;
  handleOpenPopup: (popup: PopupConfig) => void;
  handleClosePopup: () => void;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => void;
};

export default function Main(props: MainProps): React.JSX.Element {
  const {
    cards,
    popup,
    handleOpenPopup,
    handleClosePopup,
    handleCardLike,
    handleCardDelete,
  } = props;
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup: PopupConfig = {
    title: 'Nuevo lugar',
    children: <NewCard />,
  };

  const editProfilePopup: PopupConfig = {
    title: 'Editar perfil',
    children: <EditProfile />,
  };

  const editAvatarPopup: PopupConfig = {
    title: 'Cambiar foto de perfil',
    children: <EditAvatar />,
  };

  return (
    <main className='content'>
      <section className='profile page__section'>
        <button
          className='profile__avatar-button'
          type='button'
          aria-label='Cambiar foto de perfil'
          onClick={() => handleOpenPopup(editAvatarPopup)}
        >
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name ?? 'Avatar del perfil'}
            className='profile__image'
          />
        </button>
        <div className='profile__info'>
          <h1 className='profile__title'>{currentUser?.name}</h1>
          <button
            className='profile__edit-button'
            type='button'
            aria-label='Editar perfil'
            onClick={() => handleOpenPopup(editProfilePopup)}
          ></button>
          <p className='profile__description'>{currentUser?.about}</p>
        </div>
        <button
          className='profile__add-button'
          type='button'
          aria-label='Agregar tarjeta'
          onClick={() => handleOpenPopup(newCardPopup)}
        ></button>
      </section>

      <section className='cards page__section' aria-label='Lugares favoritos'>
        <ul className='cards__list'>
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
              handleCardLike={handleCardLike}
              handleCardDelete={handleCardDelete}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          onClose={handleClosePopup}
          title={popup.title}
          isOpen={popup !== null}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  );
}
