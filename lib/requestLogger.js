import { logger } from './logger.js';

export function logRequest(req, label) {
  const payload = {
    method: req.method,
    path: req.path,
    ...(req.query && Object.keys(req.query).length ? { query: req.query } : {}),
    ...(req.body && Object.keys(req.body).length ? { body: req.body } : {}),
  };
  logger.info(payload, label);
}
