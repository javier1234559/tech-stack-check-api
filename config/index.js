import path from 'path';

const CHROME_PATH = '/snap/bin/chromium';
process.env.CHROMIUM_BIN = process.env.CHROME_PATH || process.env.CHROMIUM_BIN || CHROME_PATH;

export const PORT = Number(process.env.PORT) || 3999;
export const OUTPUT_DIR = path.join(process.cwd(), 'output');
export const CHROMIUM_BIN = process.env.CHROMIUM_BIN;

const defaultBaseUrl = `http://localhost:${Number(process.env.PORT) || 3999}`;
export const BASE_URL = (process.env.BASE_URL || defaultBaseUrl).replace(/\/$/, '');
