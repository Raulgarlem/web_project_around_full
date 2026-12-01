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

const requireUserId = (req: Request) => {
  const userId = req.user?._id;
  if (!userId) {
    throw Object.assign(new Error('Usuario no autorizado'), { statusCode: 401 });
  }
  return userId;
};

type StoredCard = CardResponseSource & { _id: Types.ObjectId; owner: Types.ObjectId };

const requireCard = (card: StoredCard | null): StoredCard => {
  if (!card) {
    throw Object.assign(new Error('ID de tarjeta no encontrado'), { statusCode: 404 });
  }
  return card;
};

const getOwnedCardFilter = async (req: Request, userId: string) => {
  const card = requireCard(await Card.findById(req.params.id));
  if (card.owner?.toString() !== userId) {
    throw Object.assign(new Error('No tienes permiso para modificar esta tarjeta'), {
      statusCode: 403,
    });
  }
  return { _id: card._id, owner: card.owner };
};

const getCards = async (req: Request, res: Response) => {
  const userId = requireUserId(req);
  const cards = await Card.find({ owner: userId }).sort({ createdAt: -1, _id: -1 });
  const cardsWithIsLiked = cards.map((card) =>
    addIsLiked(card, userId),
  );

  res.json(cardsWithIsLiked);
};

const createCard = async (req: Request, res: Response) => {
  const { name, link } = req.body as { name: string; link: string };
  const owner = requireUserId(req);

  const card = await Card.create({ name, link, owner });

  res.status(201).json(addIsLiked(card, owner));
};

const deleteCard = async (req: Request, res: Response) => {
  const userId = requireUserId(req);
  const filter = await getOwnedCardFilter(req, userId);
  const card = requireCard(await Card.findOneAndDelete(filter));
  res.json(addIsLiked(card, userId));
};

const likeCard = async (req: Request, res: Response) => {
  const userId = requireUserId(req);
  const filter = await getOwnedCardFilter(req, userId);

  const card = requireCard(await Card.findOneAndUpdate(
    filter,
    { $addToSet: { likes: userId } },
    { new: true },
  ));

  res.json(addIsLiked(card, userId));
};

const dislikeCard = async (req: Request, res: Response) => {
  const userId = requireUserId(req);
  const filter = await getOwnedCardFilter(req, userId);

  const card = requireCard(await Card.findOneAndUpdate(
    filter,
    { $pull: { likes: userId } },
    { new: true },
  ));

  res.json(addIsLiked(card, userId));
};

export { getCards, createCard, deleteCard, likeCard, dislikeCard };
