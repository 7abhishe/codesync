import React, { useState } from 'react';
import { Submission } from '../types/codeSync';
import { Award, CheckCircle2, AlertTriangle, Sparkles, MessageSquare, Code, ArrowRight, Check } from 'lucide-react';

interface AIReviewCardProps {
  submission: Submission;
  onStartMockInterview: (submission: Submission) => void;
}

export const AIReviewCard: React.FC<AIReviewCardProps> = ({ submission, onStartMockInterview }) => {
  const scorecard = submission.scorecard;
  const [copied, setCopied] = useState(false);

  if (!scorecard) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Info */}
      <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(99, 102, 241, 0.1) 100%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="badge badge-platform" style={{ background: 'rgba(168, 85, 247, 0.2)', color: '#c084fc', borderColor: 'rgba(168, 85, 247, 0.4)' }}>
              <Sparkles size={12} /> Google L6 / Meta E7 Persona Evaluation
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px' }}>
              AI Principal Engineer Code Review
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Problem: <b>{submission.problemId}. {submission.problemTitle}</b> ({submission.platform} • {submission.difficulty})
            </p>
          </div>

          <button
            className="btn-primary"
            onClick={() => onStartMockInterview(submission)}
            style={{ background: 'var(--grad-cyan)', boxShadow: '0 4px 15px rgba(6, 182, 212, 0.3)' }}
          >
            <MessageSquare size={18} /> Launch AI Mock Interview
          </button>
        </div>
      </div>

      {/* Flagship Scorecard Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        
        {/* Overall Score */}
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', borderColor: 'rgba(168, 85, 247, 0.4)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>OVERALL RATING</span>
          <p style={{ fontSize: '2.5rem', fontWeight: 900, color: '#c084fc', margin: '4px 0' }}>
            {scorecard.overallScore} <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>/ 10</span>
          </p>
          <span className="badge badge-easy">Interview Ready</span>
        </div>

        {/* Readability */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Readability</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{scorecard.readabilityScore} / 10</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '8px' }}>
            <div style={{ width: `${scorecard.readabilityScore * 10}%`, height: '100%', background: '#34d399', borderRadius: '3px' }}></div>
          </div>
        </div>

        {/* Maintainability */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Maintainability</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{scorecard.maintainabilityScore} / 10</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '8px' }}>
            <div style={{ width: `${scorecard.maintainabilityScore * 10}%`, height: '100%', background: '#fbbf24', borderRadius: '3px' }}></div>
          </div>
        </div>

        {/* Optimization */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Optimization</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{scorecard.optimizationScore} / 10</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '8px' }}>
            <div style={{ width: `${scorecard.optimizationScore * 10}%`, height: '100%', background: '#38bdf8', borderRadius: '3px' }}></div>
          </div>
        </div>

      </div>

      {/* Complexity & Feedback Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        
        {/* Algorithmic Complexity Badges */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Algorithmic Complexity Validation</h3>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1, background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '16px', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Time Complexity</span>
              <p style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#818cf8', marginTop: '4px' }}>
                {scorecard.timeComplexity}
              </p>
            </div>

            <div style={{ flex: 1, background: 'rgba(6, 186, 212, 0.12)', border: '1px solid rgba(6, 186, 212, 0.3)', padding: '16px', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Space Complexity</span>
              <p style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#38bdf8', marginTop: '4px' }}>
                {scorecard.spaceComplexity}
              </p>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Executive Summary</h4>
            <p style={{ fontSize: '0.9rem', color: '#e5e7eb', lineHeight: '1.6' }}>
              {scorecard.summaryFeedback}
            </p>
          </div>
        </div>

        {/* Strengths & Refactor Suggestions */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#34d399', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} /> Key Code Strengths
            </h4>
            <ul style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {scorecard.keyStrengths.map((str, idx) => (
                <li key={idx}>{str}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fbbf24', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertTriangle size={16} /> Principal Refactoring Tips
            </h4>
            <ul style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {scorecard.refactoringSuggestions.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Improved Code Comparison */}
      {scorecard.improvedCodeSnippet && (
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={18} color="var(--accent-indigo)" /> AI Principal Engineer Suggested Refactoring
            </h3>
            <button
              className="btn-secondary"
              onClick={() => {
                navigator.clipboard.writeText(scorecard.improvedCodeSnippet || '');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              style={{ padding: '4px 10px', fontSize: '0.75rem' }}
            >
              {copied ? <><Check size={14} color="#34d399" /> Copied</> : 'Copy Code'}
            </button>
          </div>

          <pre className="code-container" style={{ maxHeight: '350px' }}>
            {scorecard.improvedCodeSnippet}
          </pre>
        </div>
      )}

      {/* Potential Interview Questions */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquare size={18} color="var(--accent-cyan)" /> Expected Follow-up Interview Questions
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {scorecard.interviewQuestions.map((q, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', padding: '12px 16px', borderRadius: '10px', fontSize: '0.9rem' }}>
              <span style={{ fontWeight: 700, color: '#818cf8', marginRight: '8px' }}>Q{idx + 1}.</span> {q}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
