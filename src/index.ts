// src/index.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import engineersRouter from './routes/engineers';
import shiftsRouter from './routes/shifts';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 4000;

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Rutas principales
app.use('/engineers', engineersRouter);
app.use('/shifts', shiftsRouter);

// Middleware de error "catch-all" (por si se escapa algo)
app.use(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
);

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
