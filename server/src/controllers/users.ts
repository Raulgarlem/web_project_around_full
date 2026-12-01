import type { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/user.js';

const publicProfile = ({ _id, name, about, avatar }: InstanceType<typeof User>) => ({
  _id,
  name,
  about,
  avatar,
});

const privateProfile = (user: InstanceType<typeof User>) => ({
  ...publicProfile(user),
  email: user.email,
});

const visibleProfile = (user: InstanceType<typeof User>, viewerId?: string) =>
  user._id.toString() === viewerId ? privateProfile(user) : publicProfile(user);

const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});
  res.json(users.map((user) => visibleProfile(user, req.user?._id)));
};

const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw Object.assign(new Error('ID de usuario no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(visibleProfile(user, req.user?._id));
};

const getCurrentUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?._id);

  if (!user) {
    throw Object.assign(new Error('ID de usuario no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(privateProfile(user));
};

const createUser = async (req: Request, res: Response) => {
  const { name, about, avatar, email, password } = (req.body ?? {}) as {
    name?: string;
    about?: string;
    avatar?: string;
    email?: unknown;
    password?: unknown;
  };

  if (typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password.trim()) {
    res.status(400).json({ message: 'El correo y la contraseña son obligatorios' });
    return;
  }

  if (Array.from(password).length < 8) {
    res.status(400).json({ message: 'La contraseña debe tener al menos 8 caracteres' });
    return;
  }

  if (Buffer.byteLength(password, 'utf8') > 72) {
    res.status(400).json({ message: 'La contraseña no puede superar los 72 bytes' });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ name, about, avatar, email, password: hashedPassword });
  try {
    await user.save();
  } catch (error) {
    if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
      res.status(409).json({ message: 'El correo ya está registrado' });
      return;
    }

    throw error;
  }

  res.status(201).json(privateProfile(user));
};

const login = async (req: Request, res: Response) => {
  const { email, password } = (req.body ?? {}) as {
    email?: unknown;
    password?: unknown;
  };

  if (typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password.trim()) {
    res.status(400).json({ message: 'El correo y la contraseña son obligatorios' });
    return;
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || Buffer.byteLength(password, 'utf8') > 72 ||
      !(await bcrypt.compare(password, user.password))) {
    res.status(401).json({ message: 'Credenciales inválidas' });
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET no está configurado');
  }

  const token = jwt.sign({ _id: user._id.toString() }, secret, { expiresIn: '7d' });
  res.status(200).json({
    token,
    user: privateProfile(user),
  });
};

const updateProfile = async (req: Request, res: Response) => {
  const { name, about } = req.body as { name: string; about: string };
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { name, about },
    { new: true, runValidators: true },
  );

  if (!user) {
    throw Object.assign(new Error('ID de usuario no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(privateProfile(user));
};

const updateAvatar = async (req: Request, res: Response) => {
  const { avatar } = req.body as { avatar: string };
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    { avatar },
    { new: true, runValidators: true },
  );

  if (!user) {
    throw Object.assign(new Error('ID de usuario no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(privateProfile(user));
};

export {
  getUsers,
  getUserById,
  getCurrentUser,
  createUser,
  login,
  updateProfile,
  updateAvatar,
};
