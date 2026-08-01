import React from 'react';
import { UserStats, Submission } from '../types/codeSync';
import { CheckCircle2, Flame, Award, Cpu, ArrowUpRight, Code, ExternalLink, Sparkles } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  onSelectSubmission: (submission: Submission) => void;
  onLaunchSimulator: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, onSelectSubmission, onLaunchSimulator }) => {
  // Generate dummy heatmap cells (52 weeks x 7 days)
  const heatmapData = Array.from({ length: 364 }, (_, i) => {
    const rand = (i * 13) % 10;
    if (rand > 7) return 4;
    if (rand > 5) return 3;
    if (rand > 3) return 2;
    if (rand > 1) return 1;
    return 0;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Hero Banner */}
      <div className="glass-panel" style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.1) 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <span className="badge badge-platform" style={{ marginBottom: '8px' }}>
            <Sparkles size={12} /> AI Principal Engineer Review Connected
          </span>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '6px 0' }}>
            Welcome back, Abhishek 👋
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '600px' }}>
            Your competitive programming submissions from <b>LeetCode</b>, <b>Codeforces</b>, and <b>CodeChef</b> are automatically reviewed by AI and synced directly to your GitHub repository.
          </p>
        </div>

        <button className="btn-primary" onClick={onLaunchSimulator} style={{ padding: '12px 24px', fontSize: '0.95rem' }}>
          <Sparkles size={18} /> Test Live Submission Sync
        </button>
      </div>

      {/* Key Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Total Solved & Synced</span>
            <CheckCircle2 size={20} color="#10b981" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px' }}>{stats.totalSolved}</p>
          <span style={{ fontSize: '0.75rem', color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
            <ArrowUpRight size={12} /> +12 solved this week
          </span>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Current Coding Streak</span>
            <Flame size={20} color="#f59e0b" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', color: '#fbbf24' }}>{stats.currentStreak} Days</p>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Personal Best: {stats.longestStreak} Days
          </span>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>AI Readiness Score</span>
            <Award size={20} color="#a855f7" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', color: '#c084fc' }}>9.4 / 10</p>
          <span style={{ fontSize: '0.75rem', color: '#c084fc' }}>
            Top 2% Candidate Benchmark
          </span>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Acceptance Rate</span>
            <Cpu size={20} color="#06b6d4" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', color: '#38bdf8' }}>{stats.acceptanceRate}%</p>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Based on 508 total submissions
          </span>
        </div>
      </div>

      {/* Heatmap Section */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>2026 Competitive Programming Consistency</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Auto-synced submissions across LeetCode, Codeforces, CodeChef</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>Less</span>
            <div className="heatmap-cell" style={{ background: 'rgba(255, 255, 255, 0.05)' }}></div>
            <div className="heatmap-cell heatmap-lvl-1"></div>
            <div className="heatmap-cell heatmap-lvl-2"></div>
            <div className="heatmap-cell heatmap-lvl-3"></div>
            <div className="heatmap-cell heatmap-lvl-4"></div>
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div style={{ overflowX: 'auto', paddingBottom: '8px' }}>
          <div className="heatmap-grid" style={{ minWidth: '700px' }}>
            {heatmapData.map((val, idx) => (
              <div
                key={idx}
                className={`heatmap-cell ${val > 0 ? `heatmap-lvl-${val}` : ''}`}
                title={`Day ${idx + 1}: ${val * 2} submissions synced`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Platform & Language Distribution */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
        
        {/* Platforms */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>Platform Distribution</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                <span>LeetCode</span>
                <span style={{ fontWeight: 600 }}>{stats.platformBreakdown.LeetCode} problems</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '61%', height: '100%', background: 'var(--grad-amber)' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                <span>Codeforces</span>
                <span style={{ fontWeight: 600 }}>{stats.platformBreakdown.Codeforces} problems</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '23%', height: '100%', background: 'var(--grad-cyan)' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                <span>CodeChef</span>
                <span style={{ fontWeight: 600 }}>{stats.platformBreakdown.CodeChef} problems</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '16%', height: '100%', background: 'var(--grad-primary)' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>Difficulty Breakdown</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '16px', borderRadius: '12px' }}>
              <span className="badge badge-easy">Easy</span>
              <p style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '8px', color: '#34d399' }}>{stats.difficultyBreakdown.Easy}</p>
            </div>

            <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '16px', borderRadius: '12px' }}>
              <span className="badge badge-medium">Medium</span>
              <p style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '8px', color: '#fbbf24' }}>{stats.difficultyBreakdown.Medium}</p>
            </div>

            <div style={{ background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.2)', padding: '16px', borderRadius: '12px' }}>
              <span className="badge badge-hard">Hard</span>
              <p style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '8px', color: '#f87171' }}>{stats.difficultyBreakdown.Hard}</p>
            </div>
          </div>
        </div>

      </div>

      {/* Recent Synced Submissions Table */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Recent Synced Submissions</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click any submission to inspect the AI Principal Engineer Review</p>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 16px' }}>Problem</th>
                <th style={{ padding: '12px 16px' }}>Platform</th>
                <th style={{ padding: '12px 16px' }}>Difficulty</th>
                <th style={{ padding: '12px 16px' }}>Language</th>
                <th style={{ padding: '12px 16px' }}>Runtime / Memory</th>
                <th style={{ padding: '12px 16px' }}>AI Score</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentSyncs.map(sub => (
                <tr
                  key={sub.id}
                  style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)', cursor: 'pointer' }}
                  className="glass-panel-interactive"
                  onClick={() => onSelectSubmission(sub)}
                >
                  <td style={{ padding: '16px', fontWeight: 600 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Code size={16} color="var(--accent-indigo)" />
                      <span>{sub.problemId}. {sub.problemTitle}</span>
                    </div>
                  </td>

                  <td style={{ padding: '16px' }}>
                    <span className="badge badge-platform">{sub.platform}</span>
                  </td>

                  <td style={{ padding: '16px' }}>
                    <span className={`badge ${sub.difficulty === 'Easy' ? 'badge-easy' : sub.difficulty === 'Hard' ? 'badge-hard' : 'badge-medium'}`}>
                      {sub.difficulty}
                    </span>
                  </td>

                  <td style={{ padding: '16px', fontFamily: 'var(--font-mono)' }}>
                    {sub.language}
                  </td>

                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>
                    {sub.runtime} | {sub.memory}
                  </td>

                  <td style={{ padding: '16px' }}>
                    <span style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '4px 8px', borderRadius: '6px', fontWeight: 700 }}>
                      {sub.scorecard?.overallScore} / 10
                    </span>
                  </td>

                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                      View Review <ExternalLink size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
