import { validationResult } from 'express-validator';
import { sendResponse } from '../utils/response.js';

/**
 * Middleware to handle express-validator results.
 * Returns 400 if validation errors are found.
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendResponse(res, 400, null, errors.array());
  }
  next();
};
