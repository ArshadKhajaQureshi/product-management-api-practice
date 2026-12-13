import { sendResponse } from '../utils/response.js';

/**
 * Global error handler middleware.
 * Catches unexpected errors and returns a consistent envelope.
 */
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return sendResponse(res, statusCode, null, message);
};
