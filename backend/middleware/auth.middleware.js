import { verifyAccessToken } from '../utils/jwt.utils.js';
import User from '../models/user.model.js';
import { errorResponse } from '../utils/response.utils.js';

export const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return errorResponse(res, 401, 'Not authorized to access this route');
    }

    try {
      const decoded = verifyAccessToken(token);
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return errorResponse(res, 401, 'User no longer exists');
      }

      req.user = user;
      next();
    } catch (error) {
      return errorResponse(res, 401, 'Token is invalid or expired');
    }
  } catch (error) {
    next(error);
  }
};
