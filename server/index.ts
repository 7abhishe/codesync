import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { authRouter } from './routes/auth';
import { syncRouter } from './routes/sync';
import { aiReviewRouter } from './routes/aiReview';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'CodeSync AI Unified Full-Stack Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Routers
app.use('/api/auth', authRouter);
app.use('/api/sync', syncRouter);
app.use('/api/ai', aiReviewRouter);

// Serve Static Frontend Assets from dist/
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback for React Single Page Application routing
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'));
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`⚡ CodeSync AI Unified Full-Stack Platform running live at http://127.0.0.1:${PORT}`);
  });
}

export default app;
