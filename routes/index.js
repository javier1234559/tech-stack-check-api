import { Router } from 'express';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import analyzeRouter from './analyze.js';
import deepAnalyzeRouter from './deepAnalyze.js';
import domRouter from './dom.js';
import { BASE_URL } from '../config/index.js';

const router = Router();

router.get('/', (req, res) => res.redirect('/api/docs'));

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tech Stack Check API',
      version: '1.0.0',
      description: [
        '**Endpoints**',
        '- `GET /api/analyze?url=...` — Simple tech stack detection. Returns `{ url, technologies }`.',
        '- `POST /api/deep-analyze` — Full Wappalyzer analysis. Request body: JSON with **required** `url` and optional fields (see schema below). All options match the Wappalyzer CLI.',
        '- `GET /api/dom?url=...` — Fetch page HTML via Puppeteer. Returns `{ url, html }`.',
        '',
        '**Authentication:** None. **Base path:** `/api`.',
      ].join('\n\n'),
    },
    servers: [{ url: BASE_URL, description: 'API server' }],
  },
  apis: ['./docs/openapi.js'],
});

router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
router.use(analyzeRouter);
router.use(deepAnalyzeRouter);
router.use(domRouter);

export default router;
