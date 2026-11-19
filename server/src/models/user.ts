import mongoose from 'mongoose';
import urlPattern from './url-pattern.js';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) => urlPattern.test(value),
      message: 'El enlace del avatar no es válido',
    },
  },
});

const User = mongoose.model('User', userSchema);

export default User;
