import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { createUser, login } from './controllers/users.js';
import { auth } from './middleware/auth.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { loginLimiter, registerLimiter } from './middleware/limiter.js';
import router from './routes/index.js';

const PORT = Number(process.env.PORT) || 3001;
const app = express();

mongoose
  .connect('mongodb://localhost:27017/aroundb')
  .then(() => {
    console.warn('Conectado a MongoDB');
  })
  .catch((error: unknown) => {
    console.error('Error de conexión', error);
  });

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));
app.post('/signup', registerLimiter, createUser);
app.post('/signin', loginLimiter, login);

app.use(auth);
app.use(router);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.warn(`Server is running at http://localhost:${PORT}`);
});
