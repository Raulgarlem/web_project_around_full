import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';

type AppError = Error & {
  statusCode?: number;
};

const notFoundHandler = (
  _req: Request,
  _res: Response,
  next: NextFunction,
) => {
  next(
    Object.assign(new Error('Recurso solicitado no encontrado'), {
      statusCode: 404,
    }),
  );
};

const errorHandler = (
  error: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  void _next;
  const isMongooseError =
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError;
  const statusCode = isMongooseError ? 400 : (error.statusCode ?? 500);
  if (statusCode === 500) {
    console.error('Error interno del servidor', error);
  }

  const message =
    statusCode === 500 ? 'Ha ocurrido un error en el servidor' : error.message;

  res.status(statusCode).json({ message });
};

export { errorHandler, notFoundHandler };
