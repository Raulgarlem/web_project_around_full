const AUTH_URL = 'https://se-register-api.en.tripleten-services.com/v1';

interface AuthUser {
  _id: string;
  email: string;
}

interface AuthResponse {
  data?: AuthUser;
  token?: string;
  message?: string;
  error?: string;
}

async function request(
  endpoint: string,
  options: RequestInit = {},
): Promise<AuthResponse> {
  const response = await fetch(`${AUTH_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  const body = (await response.json()) as AuthResponse;

  if (!response.ok) {
    throw new Error(body.message || body.error || 'Error de autenticación');
  }

  return body;
}

export async function register(
  email: string,
  password: string,
): Promise<AuthUser> {
  const response = await request('/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (!response.data) throw new Error('Respuesta de registro no válida');
  return response.data;
}

export async function authorize(
  email: string,
  password: string,
): Promise<string> {
  const response = await request('/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (!response.token) throw new Error('Respuesta de inicio de sesión no válida');
  return response.token;
}

export async function checkToken(token: string): Promise<AuthUser> {
  const response = await request('/users/me', {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.data) throw new Error('Token no válido');
  return response.data;
}
