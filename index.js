import './config/index.js';
import express from 'express';
import cors from 'cors';
import apiRouter from './routes/index.js';
import { PORT, BASE_URL } from './config/index.js';
import { logger } from './lib/logger.js';

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', apiRouter);

app.listen(PORT, () => {
  logger.info({ port: PORT, baseUrl: BASE_URL }, 'server listening');
  logger.debug(`Base URL: ${BASE_URL}`);
  logger.debug(`GET  /api/analyze?url=...`);
  logger.debug('POST /api/deep-analyze (body: url, output, ...)');
  logger.debug('GET  /api/dom?url=...');
  logger.debug('GET  /api or /api/docs → Swagger');
});
