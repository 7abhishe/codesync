import React, { useState } from 'react';
import { Submission, Platform, Difficulty, GeneratedFolderStructure } from '../types/codeSync';
import { buildFolderStructure, getFullPath } from '../services/githubSyncEngine';
import { generateAIPrincipalReview } from '../services/aiReviewService';
import { Zap, GitCommit, FileCode, FileText, FileJson, CheckCircle2, ArrowRight, Sparkles, Folder, Play } from 'lucide-react';

interface SyncSimulatorProps {
  onSubmissionSynced: (newSub: Submission) => void;
  onViewReview: (sub: Submission) => void;
}

export const SyncSimulator: React.FC<SyncSimulatorProps> = ({ onSubmissionSynced, onViewReview }) => {
  const [platform, setPlatform] = useState<Platform>('LeetCode');
  const [problemId, setProblemId] = useState('0015');
  const [problemTitle, setProblemTitle] = useState('3Sum');
  const [topic, setTopic] = useState('Two Pointers');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [language, setLanguage] = useState<'C++' | 'Python' | 'Java' | 'TypeScript'>('C++');

  const [code, setCode] = useState(`class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        for (int i = 0; i < nums.size(); i++) {
            if (i > 0 && nums[i] == nums[i-1]) continue;
            int l = i + 1, r = nums.size() - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    res.push_back({nums[i], nums[l], nums[r]});
                    while (l < r && nums[l] == nums[l+1]) l++;
                    while (l < r && nums[r] == nums[r-1]) r--;
                    l++; r--;
                }
            }
        }
        return res;
    }
};`);

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStep, setSyncStep] = useState(0);
  const [generatedResult, setGeneratedResult] = useState<{ sub: Submission; folder: GeneratedFolderStructure } | null>(null);
  const [activeFileTab, setActiveFileTab] = useState<'solution' | 'readme' | 'metadata'>('solution');

  const handleRunSync = () => {
    setIsSyncing(true);
    setSyncStep(1);
    setGeneratedResult(null);

    // Step sequence simulation
    setTimeout(() => setSyncStep(2), 600);
    setTimeout(() => setSyncStep(3), 1200);
    setTimeout(() => setSyncStep(4), 1800);
    setTimeout(() => {
      const newSub: Submission = {
        id: `sub-${Date.now()}`,
        problemId,
        problemTitle,
        platform,
        topic,
        difficulty,
        language,
        runtime: '8 ms',
        memory: '14.5 MB',
        code,
        timestamp: 'Just now',
        accepted: true
      };
      newSub.scorecard = generateAIPrincipalReview(newSub);

      const folderStruct = buildFolderStructure(newSub);

      setGeneratedResult({ sub: newSub, folder: folderStruct });
      setSyncStep(5);
      setIsSyncing(false);
      onSubmissionSynced(newSub);
    }, 2400);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Info */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{ background: 'var(--grad-primary)', padding: '8px', borderRadius: '10px' }}>
            <Zap size={20} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Automated GitHub Directory Sync Simulator</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '800px' }}>
          Test how CodeSync AI intercepts an accepted submission, normalizes folder paths according to Section 5 of the BRD (<code style={{ color: '#818cf8' }}>Platform/Topic/Padded_Problem_Name/</code>), creates the 3-file bundle, and commits to GitHub.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        
        {/* Input Form */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Play size={18} color="var(--accent-indigo)" /> Simulate Accepted Submission Payload
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Target Platform</label>
              <select
                value={platform}
                onChange={e => setPlatform(e.target.value as Platform)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }}
              >
                <option value="LeetCode">LeetCode</option>
                <option value="Codeforces">Codeforces</option>
                <option value="CodeChef">CodeChef</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Language</label>
              <select
                value={language}
                onChange={e => setLanguage(e.target.value as any)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }}
              >
                <option value="C++">C++</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="TypeScript">TypeScript</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Problem ID</label>
              <input
                type="text"
                value={problemId}
                onChange={e => setProblemId(e.target.value)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Problem Title</label>
              <input
                type="text"
                value={problemTitle}
                onChange={e => setProblemTitle(e.target.value)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Topic Category</label>
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Difficulty</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as Difficulty)}
                style={{ width: '100%', padding: '10px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Submitted Source Code</label>
            <textarea
              rows={8}
              value={code}
              onChange={e => setCode(e.target.value)}
              className="code-container"
              style={{ width: '100%', border: '1px solid var(--border-color)' }}
            />
          </div>

          <button
            className="btn-primary"
            onClick={handleRunSync}
            disabled={isSyncing}
            style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem', marginTop: '8px' }}
          >
            {isSyncing ? (
              <>Syncing to GitHub Repo...</>
            ) : (
              <>
                <Zap size={18} /> Sync Solution to GitHub & Run AI Review
              </>
            )}
          </button>
        </div>

        {/* Sync Pipeline Visualization & Generated Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Step Progress Tracker */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px', color: 'var(--text-muted)' }}>
              PIPELINE EXECUTION STATUS
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: syncStep >= 1 ? '#34d399' : 'var(--text-dim)' }}>
                <CheckCircle2 size={16} /> 1. Intercept Accepted Webhook Payload
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: syncStep >= 2 ? '#34d399' : 'var(--text-dim)' }}>
                <CheckCircle2 size={16} /> 2. Calculate Padded Path: <code style={{ fontSize: '0.75rem' }}>{platform}/{topic}/0015_3Sum/</code>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: syncStep >= 3 ? '#34d399' : 'var(--text-dim)' }}>
                <CheckCircle2 size={16} /> 3. Generate <code style={{ fontSize: '0.75rem' }}>solution.cpp</code>, <code style={{ fontSize: '0.75rem' }}>README.md</code>, <code style={{ fontSize: '0.75rem' }}>metadata.json</code>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: syncStep >= 4 ? '#34d399' : 'var(--text-dim)' }}>
                <CheckCircle2 size={16} /> 4. Create Atomic Git Commit on GitHub Repo
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: syncStep >= 5 ? '#c084fc' : 'var(--text-dim)' }}>
                <Sparkles size={16} /> 5. Run L6/E7 AI Principal Engineer Scorecard
              </div>
            </div>
          </div>

          {/* Generated Result Explorer */}
          {generatedResult && (
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Folder size={18} color="var(--accent-indigo)" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 600, color: '#818cf8' }}>
                    {getFullPath(generatedResult.folder, '')}
                  </span>
                </div>
                <button
                  className="btn-secondary"
                  onClick={() => onViewReview(generatedResult.sub)}
                  style={{ padding: '6px 12px', fontSize: '0.8rem', background: 'var(--grad-primary)', color: '#fff', border: 'none' }}
                >
                  Inspect AI Scorecard <ArrowRight size={14} />
                </button>
              </div>

              {/* File Tabs */}
              <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                <button
                  className={`btn-secondary ${activeFileTab === 'solution' ? 'active' : ''}`}
                  onClick={() => setActiveFileTab('solution')}
                  style={{ padding: '4px 10px', fontSize: '0.75rem', background: activeFileTab === 'solution' ? 'rgba(99,102,241,0.2)' : 'transparent' }}
                >
                  <FileCode size={14} /> {generatedResult.folder.files.solutionFileName}
                </button>

                <button
                  className={`btn-secondary ${activeFileTab === 'readme' ? 'active' : ''}`}
                  onClick={() => setActiveFileTab('readme')}
                  style={{ padding: '4px 10px', fontSize: '0.75rem', background: activeFileTab === 'readme' ? 'rgba(99,102,241,0.2)' : 'transparent' }}
                >
                  <FileText size={14} /> README.md
                </button>

                <button
                  className={`btn-secondary ${activeFileTab === 'metadata' ? 'active' : ''}`}
                  onClick={() => setActiveFileTab('metadata')}
                  style={{ padding: '4px 10px', fontSize: '0.75rem', background: activeFileTab === 'metadata' ? 'rgba(99,102,241,0.2)' : 'transparent' }}
                >
                  <FileJson size={14} /> metadata.json
                </button>
              </div>

              {/* File Content Preview */}
              <pre className="code-container" style={{ maxHeight: '320px', margin: 0 }}>
                {activeFileTab === 'solution' && generatedResult.folder.files.solutionContent}
                {activeFileTab === 'readme' && generatedResult.folder.files.readmeContent}
                {activeFileTab === 'metadata' && generatedResult.folder.files.metadataContent}
              </pre>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontSize: '0.8rem' }}>
                <GitCommit size={14} /> Commit Hash: <code style={{ fontFamily: 'var(--font-mono)' }}>e4f9b02a81</code> pushed to <code style={{ fontFamily: 'var(--font-mono)' }}>main</code>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
