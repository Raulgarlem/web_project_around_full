import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import CurrentUserContext from '../contexts/CurrentUserContext';
import type {
  AvatarFormData,
  CardData,
  CardFormData,
  PopupConfig,
  ProfileFormData,
  UserData,
} from '../types/types.ts';
import api from '../utils/api.ts';
import { authorize, checkToken, register } from '../utils/auth.ts';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import InfoTooltip from './InfoTooltip/InfoTooltip';
import Login from './Login/Login';
import Main from './Main/Main';
import RemoveCard from './Main/Popup/RemoveCard/RemoveCard';
import ProtectedRoute from './ProtectedRoute/ProtectedRoute';
import Register from './Register/Register';

function App(): React.JSX.Element {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [authEmail, setAuthEmail] = useState('');
  const [infoTooltip, setInfoTooltip] = useState({
    isOpen: false,
    isSuccess: false,
    message: '',
  });

  useEffect(() => {
    async function restoreSession(): Promise<void> {
      const token = localStorage.getItem('jwt');

      if (!token) {
        setIsAuthChecking(false);
        return;
      }

      try {
        const authUser = await checkToken(token);
        setAuthEmail(authUser.email);
        setIsLoggedIn(true);

        try {
          const [userData, initialCards] = await Promise.all([
            api.getUserInfo(),
            api.getInitialCards(),
          ]);

          setCurrentUser(userData);
          setCards(initialCards);
        } catch (error: unknown) {
          console.error('No se pudieron cargar los datos de la aplicación', error);
        }
      } catch (error: unknown) {
        console.error(error);
        localStorage.removeItem('jwt');
        setIsLoggedIn(false);
      } finally {
        setIsAuthChecking(false);
      }
    }

    void restoreSession();
  }, []);

  if (isAuthChecking) return <></>;

  function handleOpenPopup(popup: PopupConfig): void {
    setPopup(popup);
  }

  function handleClosePopup(): void {
    setPopup(null);
  }

  function handleCloseInfoTooltip(): void {
    setInfoTooltip((state) => ({ ...state, isOpen: false }));
  }

  async function handleLogin(email: string, password: string): Promise<void> {
    try {
      const token = await authorize(email, password);
      const authUser = await checkToken(token);

      localStorage.setItem('jwt', token);
      setAuthEmail(authUser.email);
      setIsLoggedIn(true);

      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards(),
        ]);

        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error: unknown) {
        console.error('No se pudieron cargar los datos de la aplicación', error);
      }
    } catch (error: unknown) {
      setInfoTooltip({
        isOpen: true,
        isSuccess: false,
        message: 'Uy, algo salió mal. Por favor, inténtalo de nuevo.',
      });
      throw error;
    }
  }

  async function handleRegister(
    email: string,
    password: string,
  ): Promise<void> {
    try {
      await register(email, password);
      setInfoTooltip({
        isOpen: true,
        isSuccess: true,
        message: '¡Correcto! Ya estás registrado.',
      });
    } catch (error: unknown) {
      setInfoTooltip({
        isOpen: true,
        isSuccess: false,
        message: 'Uy, algo salió mal. Por favor, inténtalo de nuevo.',
      });
      throw error;
    }
  }

  function handleSignOut(): void {
    localStorage.removeItem('jwt');
    setIsLoggedIn(false);
    setAuthEmail('');
    setCurrentUser(null);
    setCards([]);
    setPopup(null);
  }

  async function handleCardLike(card: CardData): Promise<void> {
    const isLiked = card.isLiked;

    setIsLoading(true);
    try {
      const apiCall = isLiked
        ? api.removeLike(card._id)
        : api.addLike(card._id);
      const newCard = await apiCall;

      setCards((state) =>
        state.map((currentCard) =>
          currentCard._id === card._id ? newCard : currentCard,
        ),
      );
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  function handleCardDelete(card: CardData): void {
    setPopup({
      title: '¿Estás seguro/a?',
      children: <RemoveCard card={card} />,
    });
  }

  async function handleConfirmCardDelete(card: CardData): Promise<void> {
    setIsLoading(true);
    try {
      await api.deleteCard(card._id);
      setCards((state) =>
        state.filter((currentCard) => currentCard._id !== card._id),
      );
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleUpdateUser(data: ProfileFormData): Promise<void> {
    setIsLoading(true);
    try {
      const updatedUser = await api.updateUserInfo(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleUpdateAvatar(data: AvatarFormData): Promise<void> {
    setIsLoading(true);
    try {
      const updatedUser = await api.updateAvatar(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddPlaceSubmit(data: CardFormData): Promise<void> {
    setIsLoading(true);
    try {
      const newCard = await api.addCard(data);
      setCards((state) => [newCard, ...state]);
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        isLoading,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
        handleConfirmCardDelete,
      }}
    >
      <div className='page'>
        <div className='page__content'>
          <Header
            email={authEmail}
            isLoggedIn={isLoggedIn}
            onSignOut={handleSignOut}
          />
          <Routes>
            <Route
              path='/'
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Main
                    cards={cards}
                    handleOpenPopup={handleOpenPopup}
                    handleClosePopup={handleClosePopup}
                    handleCardLike={handleCardLike}
                    handleCardDelete={handleCardDelete}
                    popup={popup}
                  />
                  <Footer />
                </ProtectedRoute>
              }
            />
            <Route
              path='/signin'
              element={
                isLoggedIn ? (
                  <Navigate to='/' replace />
                ) : (
                  <Login onLogin={handleLogin} />
                )
              }
            />
            <Route
              path='/signup'
              element={
                isLoggedIn ? (
                  <Navigate to='/' replace />
                ) : (
                  <Register onRegister={handleRegister} />
                )
              }
            />
            <Route
              path='*'
              element={<Navigate to={isLoggedIn ? '/' : '/signin'} replace />}
            />
          </Routes>
        </div>
        <InfoTooltip
          isOpen={infoTooltip.isOpen}
          isSuccess={infoTooltip.isSuccess}
          message={infoTooltip.message}
          onClose={handleCloseInfoTooltip}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
