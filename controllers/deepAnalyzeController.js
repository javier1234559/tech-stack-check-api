import * as wappalyzerService from '../services/wappalyzerService.js';
import * as saveService from '../services/saveService.js';
import { logger } from '../lib/logger.js';
import { logRequest } from '../lib/requestLogger.js';
import { validateDeepAnalyzeBody } from '../lib/deepAnalyzeSchema.js';

export async function deepAnalyze(req, res) {
  logRequest(req, 'deep-analyze request');
  const { valid, error, sanitized } = validateDeepAnalyzeBody(req.body);
  if (!valid) {
    logger.warn({ error, bodyKeys: req.body ? Object.keys(req.body) : [] }, 'deep-analyze validation failed');
    return res.status(400).json({ error });
  }
  const body = sanitized;
  const rawUrl = body.url;
  const url = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
  const outputBase = body.output ? String(body.output).trim() : null;
  try {
    const results = await wappalyzerService.deepAnalyze(url, body);
    let saved = null;
    if (outputBase) {
      try {
        saved = await saveService.savePageHtmlAndHeaders(url, outputBase);
      } catch (e) {
        logger.warn({ err: e, url }, 'save failed');
      }
    }
    return res.json({ ...results, saved });
  } catch (err) {
    logger.error({ err, url }, 'deep-analyze error');
    return res.status(500).json({ error: err.message });
  }
}
