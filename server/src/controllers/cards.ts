import type { Request, Response } from 'express';
import type { Types } from 'mongoose';
import Card from '../models/card.js';

type CardResponseSource = {
  likes: Types.ObjectId[];
  toObject: () => Record<string, unknown>;
};

const addIsLiked = (card: CardResponseSource, userId?: string) => ({
  ...card.toObject(),
  isLiked: card.likes.some((id) => id.toString() === userId),
});

const getCards = async (req: Request, res: Response) => {
  const cards = await Card.find({});
  const cardsWithIsLiked = cards.map((card) =>
    addIsLiked(card, req.user?._id),
  );

  res.json(cardsWithIsLiked);
};

const createCard = async (req: Request, res: Response) => {
  const { name, link } = req.body as { name: string; link: string };
  const owner = req.user?._id;

  if (!owner) {
    throw Object.assign(new Error('Usuario no autorizado'), {
      statusCode: 401,
    });
  }

  const card = await Card.create({ name, link, owner });

  res.status(201).json(addIsLiked(card, owner));
};

const deleteCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndDelete(req.params.id);

  if (!card) {
    throw Object.assign(new Error('ID de tarjeta no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(addIsLiked(card, req.user?._id));
};

const likeCard = async (req: Request, res: Response) => {
  const userId = req.user?._id;

  if (!userId) {
    throw Object.assign(new Error('Usuario no autorizado'), {
      statusCode: 401,
    });
  }

  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: userId } },
    { new: true },
  );

  if (!card) {
    throw Object.assign(new Error('ID de tarjeta no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(addIsLiked(card, userId));
};

const dislikeCard = async (req: Request, res: Response) => {
  const userId = req.user?._id;

  if (!userId) {
    throw Object.assign(new Error('Usuario no autorizado'), {
      statusCode: 401,
    });
  }

  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: userId } },
    { new: true },
  );

  if (!card) {
    throw Object.assign(new Error('ID de tarjeta no encontrado'), {
      statusCode: 404,
    });
  }

  res.json(addIsLiked(card, userId));
};

export { getCards, createCard, deleteCard, likeCard, dislikeCard };
