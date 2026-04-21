import User from '../models/user.model.js';
import { generateAccessToken, generateRefreshToken, setRefreshTokenCookie, clearRefreshTokenCookie, verifyRefreshToken } from '../utils/jwt.utils.js';
import { successResponse, errorResponse } from '../utils/response.utils.js';

export const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse(res, 400, 'User already exists');
    }

    const user = await User.create({ email, password });
    
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    setRefreshTokenCookie(res, refreshToken);

    return successResponse(res, 201, 'User registered successfully', {
      user: { id: user._id, email: user.email },
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, 401, 'Invalid credentials');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 401, 'Invalid credentials');
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    setRefreshTokenCookie(res, refreshToken);

    return successResponse(res, 200, 'Login successful', {
      user: { id: user._id, email: user.email },
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    clearRefreshTokenCookie(res);
    return successResponse(res, 200, 'Logged out successfully');
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return errorResponse(res, 401, 'Refresh token not found');
    }

    const decoded = verifyRefreshToken(token);
    const user = await User.findById(decoded.id);

    if (!user) {
      return errorResponse(res, 401, 'User not found');
    }

    const accessToken = generateAccessToken(user._id);
    
    return successResponse(res, 200, 'Token refreshed', { accessToken });
  } catch (error) {
    return errorResponse(res, 401, 'Invalid or expired refresh token');
  }
};

export const me = async (req, res, next) => {
  try {
    return successResponse(res, 200, 'User details retrieved', {
      user: { id: req.user._id, email: req.user.email },
    });
  } catch (error) {
    next(error);
  }
};
