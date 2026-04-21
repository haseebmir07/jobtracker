import express from 'express';
import { check } from 'express-validator';
import { register, login, logout, refresh, me } from '../controllers/auth.controller.js';
import validate from '../middleware/validate.middleware.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post(
  '/register',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    validate,
  ],
  register
);

router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
    validate,
  ],
  login
);

router.post('/logout', logout);

router.post('/refresh', refresh);

router.get('/me', protect, me);

export default router;
