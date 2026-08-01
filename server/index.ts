import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { syncRouter } from './routes/sync';
import { aiReviewRouter } from './routes/aiReview';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'CodeSync AI Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/sync', syncRouter);
app.use('/api/ai', aiReviewRouter);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`⚡ CodeSync AI Full-Stack API Server listening on port ${PORT}`);
  });
}

export default app;
