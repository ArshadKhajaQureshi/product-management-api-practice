/**
 * Utility to send standardized JSON responses.
 * Format: { success, data, error }
 */

export const sendResponse = (res, statusCode, data = null, error = null) => {
  return res.status(statusCode).json({
    success: !error,
    data,
    error,
  });
};
