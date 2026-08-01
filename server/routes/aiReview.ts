import { Router } from 'express';
import { generateAIPrincipalReview } from '../../src/services/aiReviewService';

export const aiReviewRouter = Router();

/**
 * POST /api/ai/review
 * Runs full Google L6 / Meta E7 evaluation on code submission
 */
aiReviewRouter.post('/review', (req, res) => {
  const { code, language, problemTitle, topic } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Source code is required for AI evaluation' });
  }

  const scorecard = generateAIPrincipalReview({
    code,
    language: language || 'C++',
    problemTitle: problemTitle || 'Algorithm Problem',
    topic: topic || 'Data Structures'
  });

  return res.json({
    success: true,
    scorecard
  });
});
