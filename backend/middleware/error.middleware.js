import { errorResponse } from '../utils/response.utils.js';

const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Handle mongoose errors specifically
  if (err.name === 'ValidationError') {
    const valErrors = Object.values(err.errors).map(e => e.message);
    return errorResponse(res, 400, valErrors[0]);
  }
  
  if (err.code === 11000) {
    return errorResponse(res, 400, 'Duplicate field value entered');
  }

  return errorResponse(res, statusCode, message);
};

export default errorMiddleware;
