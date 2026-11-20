import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface LoginProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

function Login({ onLogin }: LoginProps): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(
    event: React.SubmitEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await onLogin(email, password);
      navigate('/');
    } catch {
      // App muestra el error mediante InfoTooltip.
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className='auth page__section'>
      <h1 className='auth__title'>
        <span className='auth__copy auth__copy_type_desktop'>Inicia sesión</span>
        <span className='auth__copy auth__copy_type_mobile'>Iniciar sesión</span>
      </h1>
      <form className='auth__form' onSubmit={handleSubmit}>
        <input
          className='auth__input'
          type='email'
          name='email'
          placeholder='Correo electrónico'
          autoComplete='email'
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          className='auth__input'
          type='password'
          name='password'
          placeholder='Contraseña'
          autoComplete='current-password'
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button
          className='auth__submit'
          type='submit'
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            'Entrando...'
          ) : (
            <>
              <span className='auth__copy auth__copy_type_desktop'>
                Inicia sesión
              </span>
              <span className='auth__copy auth__copy_type_mobile'>
                Iniciar sesión
              </span>
            </>
          )}
        </button>
      </form>
      <p className='auth__caption'>
        ¿Aún no eres miembro?{' '}
        <Link className='auth__link' to='/signup'>
          Regístrate aquí
        </Link>
      </p>
    </main>
  );
}

export default Login;
