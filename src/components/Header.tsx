import React from 'react';
import { Zap, GitBranch, Flame, CheckCircle2, Award, Terminal } from 'lucide-react';

interface HeaderProps {
  activeTab: 'dashboard' | 'simulator' | 'review' | 'explorer';
  setActiveTab: (tab: 'dashboard' | 'simulator' | 'review' | 'explorer') => void;
  streak: number;
  totalSolved: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, streak, totalSolved }) => {
  return (
    <header style={{ borderBottom: '1px solid var(--border-color)', background: 'rgba(10, 13, 20, 0.85)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)' }}>
            <Zap size={24} color="#fff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }} className="text-gradient">
                CodeSync AI
              </span>
              <span className="badge badge-platform" style={{ fontSize: '0.65rem' }}>v1.0 BRD</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CP to GitHub Portfolio + AI Reviews</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.04)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <button
            className={`btn-secondary ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
            style={{
              background: activeTab === 'dashboard' ? 'var(--grad-primary)' : 'transparent',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.85rem'
            }}
          >
            <Award size={16} /> Dashboard
          </button>

          <button
            className={`btn-secondary ${activeTab === 'simulator' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulator')}
            style={{
              background: activeTab === 'simulator' ? 'var(--grad-primary)' : 'transparent',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.85rem'
            }}
          >
            <Zap size={16} /> Sync Simulator
          </button>

          <button
            className={`btn-secondary ${activeTab === 'review' ? 'active' : ''}`}
            onClick={() => setActiveTab('review')}
            style={{
              background: activeTab === 'review' ? 'var(--grad-primary)' : 'transparent',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.85rem'
            }}
          >
            <Terminal size={16} /> AI Principal Review
          </button>

          <button
            className={`btn-secondary ${activeTab === 'explorer' ? 'active' : ''}`}
            onClick={() => setActiveTab('explorer')}
            style={{
              background: activeTab === 'explorer' ? 'var(--grad-primary)' : 'transparent',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.85rem'
            }}
          >
            <GitBranch size={16} /> Repo Folder Viewer
          </button>
        </nav>

        {/* User Badges & Connections */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Streak */}
          <div style={{ background: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '6px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontSize: '0.85rem', fontWeight: 600 }}>
            <Flame size={16} className="animate-glow" color="#f59e0b" />
            <span>{streak} Day Streak</span>
          </div>

          {/* GitHub Repo */}
          <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '6px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontSize: '0.85rem', fontWeight: 500 }}>
            <CheckCircle2 size={16} />
            <span>abhishek/cp-portfolio</span>
          </div>
        </div>

      </div>
    </header>
  );
};
