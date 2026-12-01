import mongoose from 'mongoose';
import urlPattern from './url-pattern.js';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  name: {
    type: String,
    required: true,
    default: 'Jacques Cousteau',
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    default: 'Explorador',
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    required: true,
    default: 'https://practicum-content.s3.us-west-1.amazonaws.com/web-lat/avatar.jpg',
    validate: {
      validator: (value: string) => urlPattern.test(value),
      message: 'El enlace del avatar no es válido',
    },
  },
});

const User = mongoose.model('User', userSchema);

export default User;
