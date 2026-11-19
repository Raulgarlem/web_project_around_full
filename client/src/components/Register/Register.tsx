import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface RegisterProps {
  onRegister: (email: string, password: string) => Promise<void>;
}

function Register({ onRegister }: RegisterProps): React.JSX.Element {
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
      await onRegister(email, password);
      navigate('/signin');
    } catch {
      // App muestra el error mediante InfoTooltip.
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className='auth page__section'>
      <h1 className='auth__title'>Regístrate</h1>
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
          autoComplete='new-password'
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button
          className='auth__submit'
          type='submit'
          disabled={isSubmitting || !email || password.length < 8}
        >
          {isSubmitting ? 'Registrando...' : 'Regístrate'}
        </button>
      </form>
      <p className='auth__caption'>
        ¿Ya eres miembro?{' '}
        <Link className='auth__link' to='/signin'>
          Inicia sesión aquí
        </Link>
      </p>
    </main>
  );
}

export default Register;
