import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { createUser, login } from './controllers/users.js';
import { auth } from './middleware/auth.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { loginLimiter, registerLimiter } from './middleware/limiter.js';
import router from './routes/index.js';

const envPath = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envPath)) process.loadEnvFile(envPath);

const { MONGO_URI, CLIENT_ORIGIN, JWT_SECRET, PORT } = process.env;
const port = Number(PORT);

if (!MONGO_URI || !CLIENT_ORIGIN || !JWT_SECRET) {
  throw new Error('Configura MONGO_URI, CLIENT_ORIGIN y JWT_SECRET antes de iniciar el servidor');
}

const app = express();
app.set('trust proxy', 1);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

mongoose
  .connect(MONGO_URI, { maxPoolSize: 10 })
  .then(() => {
    console.warn('Conectado a MongoDB');
  })
  .catch((error: unknown) => {
    console.error('Error de conexión', error);
  });

app.use(express.json());
app.use(cors({ origin: CLIENT_ORIGIN }));
app.post('/signup', registerLimiter, createUser);
app.post('/signin', loginLimiter, login);

app.use(auth);
app.use(router);

app.use(notFoundHandler);
app.use(errorHandler);

if (process.env.VERCEL !== '1') {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT debe ser un entero entre 1 y 65535');
  }
  app.listen(port, () => {
    console.warn(`Servidor escuchando en el puerto ${port}`);
  });
}

export default app;
