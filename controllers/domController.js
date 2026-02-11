import * as domService from '../services/domService.js';
import { logger } from '../lib/logger.js';
import { logRequest } from '../lib/requestLogger.js';

export async function getDom(req, res) {
  logRequest(req, 'dom request');
  const rawUrl = req.query.url;
  if (!rawUrl) {
    logger.warn({ query: req.query }, 'dom called without url');
    return res.status(400).json({ error: 'Missing query parameter: url' });
  }
  const url = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
  try {
    const html = await domService.getPageHtml(url);
    return res.json({ url, html });
  } catch (err) {
    logger.error({ err, url }, 'dom error');
    return res.status(500).json({ error: err.message });
  }
}
