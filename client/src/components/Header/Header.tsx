import type { JSX } from 'react/jsx-runtime';
import { Link, useLocation } from 'react-router-dom';
import logo from '/images/logo.svg';

interface HeaderProps {
  email: string;
  isLoggedIn: boolean;
  onSignOut: () => void;
}

function Header({ email, isLoggedIn, onSignOut }: HeaderProps): JSX.Element {
  const location = useLocation();
  const isSignInPage = location.pathname === '/signin';

  return (
    <header className='header page__section'>
      <img
        src={logo}
        alt='Around the U.S logo'
        className='logo header__logo'
      />
      <div className='header__account'>
        {isLoggedIn ? (
          <>
            <span className='header__email'>{email}</span>
            <button className='header__link' type='button' onClick={onSignOut}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            className='header__link'
            to={isSignInPage ? '/signup' : '/signin'}
          >
            {isSignInPage ? 'Regístrate' : 'Iniciar sesión'}
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
