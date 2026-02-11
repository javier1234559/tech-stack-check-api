const ALLOWED_KEYS = new Set([
  'url',
  'output',
  'headers',
  'localStorage',
  'sessionStorage',
  'batchSize',
  'delay',
  'maxDepth',
  'maxUrls',
  'maxWait',
  'recursive',
  'probe',
  'noScripts',
  'noRedirect',
  'extended',
  'fast',
  'userAgent',
  'proxy',
  'debug',
  'htmlMaxCols',
  'htmlMaxRows',
]);

const STRING_KEYS = new Set(['url', 'output', 'userAgent', 'proxy']);
const NUMBER_KEYS = new Set(['batchSize', 'delay', 'maxDepth', 'maxUrls', 'maxWait', 'htmlMaxCols', 'htmlMaxRows']);
const BOOLEAN_KEYS = new Set(['recursive', 'noScripts', 'noRedirect', 'extended', 'fast', 'debug']);
const OBJECT_KEYS = new Set(['headers', 'localStorage', 'sessionStorage']);
const PROBE_VALUES = new Set(['basic', 'full']);

function isObject(v) {
  return v != null && typeof v === 'object' && !Array.isArray(v);
}

export function validateDeepAnalyzeBody(body) {
  if (body == null || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Body must be a JSON object', sanitized: null };
  }

  const raw = body;
  const keys = Object.keys(raw);
  const unknown = keys.filter((k) => !ALLOWED_KEYS.has(k));
  if (unknown.length) {
    return {
      valid: false,
      error: `Unknown field(s): ${unknown.join(', ')}. Allowed: ${[...ALLOWED_KEYS].sort().join(', ')}`,
      sanitized: null,
    };
  }

  if (!raw.url) {
    return { valid: false, error: 'Missing required field: url', sanitized: null };
  }
  if (typeof raw.url !== 'string' || !raw.url.trim()) {
    return { valid: false, error: 'Field url must be a non-empty string', sanitized: null };
  }

  const sanitized = {};
  for (const k of keys) {
    const v = raw[k];
    if (v === undefined) continue;
    if (STRING_KEYS.has(k)) {
      if (typeof v !== 'string') {
        return { valid: false, error: `Field ${k} must be a string`, sanitized: null };
      }
      sanitized[k] = k === 'url' ? v.trim() : v;
      continue;
    }
    if (NUMBER_KEYS.has(k)) {
      const n = typeof v === 'number' && Number.isFinite(v) ? v : parseInt(v, 10);
      if (Number.isNaN(n)) {
        return { valid: false, error: `Field ${k} must be a number`, sanitized: null };
      }
      sanitized[k] = n;
      continue;
    }
    if (BOOLEAN_KEYS.has(k)) {
      if (typeof v === 'boolean') {
        sanitized[k] = v;
      } else if (v === 'true' || v === '1') {
        sanitized[k] = true;
      } else if (v === 'false' || v === '0' || v === '') {
        sanitized[k] = false;
      } else {
        return { valid: false, error: `Field ${k} must be a boolean`, sanitized: null };
      }
      continue;
    }
    if (OBJECT_KEYS.has(k)) {
      if (!isObject(v)) {
        return { valid: false, error: `Field ${k} must be an object`, sanitized: null };
      }
      sanitized[k] = v;
      continue;
    }
    if (k === 'probe') {
      const s = String(v).toLowerCase();
      if (s === '' || s === 'false' || s === '0') {
        sanitized[k] = false;
      } else if (PROBE_VALUES.has(s)) {
        sanitized[k] = s;
      } else {
        return { valid: false, error: `Field probe must be false, "basic", or "full"`, sanitized: null };
      }
    }
  }
  return { valid: true, error: null, sanitized };
}
