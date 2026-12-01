import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const token = /^Bearer (\S+)$/i.exec(req.get('Authorization') ?? '')?.[1];
  if (!token) {
    res.status(401).json({ message: 'Se requiere un token de autorización' });
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET no está configurado');
  }

  let payload: string | jwt.JwtPayload;
  try {
    payload = jwt.verify(token, secret, { algorithms: ['HS256'] });
  } catch {
    res.status(401).json({ message: 'Token inválido o expirado' });
    return;
  }

  if (typeof payload !== 'object' || typeof payload._id !== 'string' || !payload._id) {
    res.status(401).json({ message: 'Token inválido o expirado' });
    return;
  }

  req.user = payload as typeof payload & { _id: string };
  next();
};
