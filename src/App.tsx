import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { SyncSimulator } from './components/SyncSimulator';
import { AIReviewCard } from './components/AIReviewCard';
import { RepoFolderViewer } from './components/RepoFolderViewer';
import { MockInterviewModal } from './components/MockInterviewModal';
import { INITIAL_SUBMISSIONS, INITIAL_USER_STATS } from './services/mockData';
import { Submission, UserStats } from './types/codeSync';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'simulator' | 'review' | 'explorer'>('dashboard');
  const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
  const [selectedSub, setSelectedSub] = useState<Submission>(INITIAL_SUBMISSIONS[0]);
  const [stats, setStats] = useState<UserStats>(INITIAL_USER_STATS);
  const [mockInterviewSub, setMockInterviewSub] = useState<Submission | null>(null);

  const handleSubmissionSynced = (newSub: Submission) => {
    setSubmissions(prev => [newSub, ...prev]);
    setSelectedSub(newSub);
    setStats(prev => ({
      ...prev,
      totalSolved: prev.totalSolved + 1,
      currentStreak: prev.currentStreak + 1,
      recentSyncs: [newSub, ...prev.recentSyncs]
    }));
  };

  const handleSelectSubmission = (sub: Submission) => {
    setSelectedSub(sub);
    setActiveTab('review');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Bar Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streak={stats.currentStreak}
        totalSolved={stats.totalSolved}
      />

      {/* Main View Container */}
      <main style={{ flex: 1, maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '32px 24px' }}>
        {activeTab === 'dashboard' && (
          <Dashboard
            stats={stats}
            onSelectSubmission={handleSelectSubmission}
            onLaunchSimulator={() => setActiveTab('simulator')}
          />
        )}

        {activeTab === 'simulator' && (
          <SyncSimulator
            onSubmissionSynced={handleSubmissionSynced}
            onViewReview={(sub) => {
              setSelectedSub(sub);
              setActiveTab('review');
            }}
          />
        )}

        {activeTab === 'review' && selectedSub && (
          <AIReviewCard
            submission={selectedSub}
            onStartMockInterview={(sub) => setMockInterviewSub(sub)}
          />
        )}

        {activeTab === 'explorer' && (
          <RepoFolderViewer submissions={submissions} />
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        <p>CodeSync AI — Competitive Programming to GitHub Portfolio Platform with AI Principal Engineer Reviews</p>
        <p style={{ fontSize: '0.75rem', marginTop: '4px', color: 'var(--text-dim)' }}>Built according to BRD Specifications • Version 1.0</p>
      </footer>

      {/* Interactive Mock Interview Modal */}
      {mockInterviewSub && (
        <MockInterviewModal
          submission={mockInterviewSub}
          onClose={() => setMockInterviewSub(null)}
        />
      )}

    </div>
  );
};

export default App;
