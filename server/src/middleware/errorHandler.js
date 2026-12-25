import { sendError } from '../utils/apiResponse.js';

export function notFound(_req, res) {
  return sendError(res, { status: 404, message: 'Route not found.' });
}

export function errorHandler(err, _req, res, _next) {
  if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(
      Object.entries(err.errors || {}).map(([key, value]) => [key, value.message])
    );
    return sendError(res, { status: 400, message: 'Validation failed.', errors });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return sendError(res, {
      status: 409,
      message: `${field} is already in use.`,
      errors: { [field]: `${field} is already in use.` },
    });
  }

  if (err.name === 'CastError') {
    return sendError(res, { status: 400, message: 'Invalid identifier.' });
  }

  console.error(err);
  return sendError(res, {
    status: err.status || 500,
    message: err.message || 'Internal server error.',
  });
}
