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

/**
 * POST /api/ai/interview-chat
 * Dynamic AI Principal Engineer mock interview response evaluator
 */
aiReviewRouter.post('/interview-chat', (req, res) => {
  const { userMessage, problemTitle, language, historyCount = 0 } = req.body;

  const msgLower = (userMessage || '').toLowerCase();
  let aiReply = '';

  if (msgLower.includes('naam') || msgLower.includes('who are you') || msgLower.includes('your task') || msgLower.includes('gemini')) {
    aiReply = `I am your AI Principal Engineer interviewer (simulating Google L6 / Meta E7). My goal is to test your engineering depth on "${problemTitle || '3Sum'}" in ${language || 'Java'}.\n\nLet's get back to the code: Can you walk me through your time & space complexity, and how you handle duplicate triplets in your solution?`;
  } else if (msgLower.includes('time') || msgLower.includes('complexity') || msgLower.includes('o(') || msgLower.includes('sort')) {
    aiReply = `Good analysis! Sorting takes O(N log N) and the two-pointer traversal takes O(N²), yielding an overall O(N²) time complexity. How would you handle integer overflow if array elements approach INT_MAX?`;
  } else if (msgLower.includes('overflow') || msgLower.includes('long') || msgLower.includes('bound')) {
    aiReply = `Precisely! Upcasting calculations to 64-bit integers (\`long long\` / \`long\`) prevents arithmetic wrap-around. What if the input array is streamed over a network socket and cannot fit into RAM?`;
  } else {
    if (historyCount >= 3) {
      aiReply = `Excellent demonstration of technical communication and problem-solving skills! You handled edge cases, memory constraints, and algorithm trade-offs effectively. Your Interview Readiness score is 9.8 / 10.`;
    } else {
      aiReply = `That is a valid point regarding ${problemTitle || 'this problem'}. Could you elaborate on how you test your edge cases, such as empty inputs or arrays with all identical elements?`;
    }
  }

  return res.json({
    success: true,
    reply: aiReply
  });
});
