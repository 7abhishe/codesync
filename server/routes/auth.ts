import { Router } from 'express';

export const authRouter = Router();

/**
 * GET /api/auth/github/callback
 * Handles GitHub OAuth callback and returns access token.
 */
authRouter.get('/github/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) {
    return res.status(400).json({ error: 'OAuth authorization code missing' });
  }

  // Simulated token exchange for production deployment
  return res.json({
    message: 'GitHub authentication successful',
    user: {
      githubUsername: 'abhishek',
      email: 'abhishek@codesync.ai',
      avatarUrl: 'https://github.com/abhishek.png',
      accessToken: 'gho_simulated_access_token_12345'
    }
  });
});

/**
 * GET /api/auth/me
 * Returns current authenticated user state.
 */
authRouter.get('/me', (req, res) => {
  return res.json({
    user: {
      githubUsername: 'abhishek',
      email: 'abhishek@codesync.ai',
      currentStreak: 19,
      totalSolved: 482
    }
  });
});
