import React, { useState } from 'react';
import { Submission } from '../types/codeSync';
import { buildFolderStructure, getFullPath } from '../services/githubSyncEngine';
import { Folder, FileCode, FileText, FileJson, ChevronRight, ChevronDown, GitBranch, Github, ExternalLink } from 'lucide-react';

interface RepoFolderViewerProps {
  submissions: Submission[];
}

export const RepoFolderViewer: React.FC<RepoFolderViewerProps> = ({ submissions }) => {
  const [selectedSubId, setSelectedSubId] = useState<string>(submissions[0]?.id || '');
  const [selectedFile, setSelectedFile] = useState<'solution' | 'readme' | 'metadata'>('readme');

  const selectedSub = submissions.find(s => s.id === selectedSubId) || submissions[0];
  const folderStruct = selectedSub ? buildFolderStructure(selectedSub) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Info */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Github size={20} color="#fff" />
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>GitHub Portfolio Directory Explorer</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
              Target Repository: <code style={{ color: '#818cf8' }}>https://github.com/abhishek/cp-portfolio</code>
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge badge-platform">
              <GitBranch size={12} /> main branch
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {submissions.length} Total Problem Bundles Pushed
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '20px' }}>
        
        {/* Left Directory Tree */}
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px', paddingLeft: '8px' }}>
            REPOSITORY TREE STRUCTURE
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {submissions.map(sub => {
              const struct = buildFolderStructure(sub);
              const isSelected = sub.id === selectedSubId;

              return (
                <div
                  key={sub.id}
                  onClick={() => setSelectedSubId(sub.id)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected ? '1px solid var(--accent-indigo)' : '1px solid transparent',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                  className="glass-panel-interactive"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600, color: isSelected ? '#fff' : 'var(--text-muted)' }}>
                    <Folder size={14} color={isSelected ? '#818cf8' : 'var(--text-muted)'} />
                    <span>{struct.platform} / {struct.topic}</span>
                  </div>

                  <div style={{ paddingLeft: '20px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: isSelected ? '#c084fc' : 'var(--text-dim)' }}>
                    └─ {struct.folderName}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right File Viewer */}
        {folderStruct && (
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Folder size={18} color="var(--accent-indigo)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 600, color: '#818cf8' }}>
                  {getFullPath(folderStruct, '')}
                </span>
              </div>
            </div>

            {/* Sub-file Tabs */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className={`btn-secondary ${selectedFile === 'readme' ? 'active' : ''}`}
                onClick={() => setSelectedFile('readme')}
                style={{ padding: '6px 14px', fontSize: '0.8rem', background: selectedFile === 'readme' ? 'var(--grad-primary)' : 'transparent', border: selectedFile === 'readme' ? 'none' : '1px solid var(--border-color)' }}
              >
                <FileText size={14} /> README.md
              </button>

              <button
                className={`btn-secondary ${selectedFile === 'solution' ? 'active' : ''}`}
                onClick={() => setSelectedFile('solution')}
                style={{ padding: '6px 14px', fontSize: '0.8rem', background: selectedFile === 'solution' ? 'var(--grad-primary)' : 'transparent', border: selectedFile === 'solution' ? 'none' : '1px solid var(--border-color)' }}
              >
                <FileCode size={14} /> {folderStruct.files.solutionFileName}
              </button>

              <button
                className={`btn-secondary ${selectedFile === 'metadata' ? 'active' : ''}`}
                onClick={() => setSelectedFile('metadata')}
                style={{ padding: '6px 14px', fontSize: '0.8rem', background: selectedFile === 'metadata' ? 'var(--grad-primary)' : 'transparent', border: selectedFile === 'metadata' ? 'none' : '1px solid var(--border-color)' }}
              >
                <FileJson size={14} /> metadata.json
              </button>
            </div>

            {/* Content Output */}
            <pre className="code-container" style={{ minHeight: '400px', margin: 0, fontSize: '0.85rem' }}>
              {selectedFile === 'solution' && folderStruct.files.solutionContent}
              {selectedFile === 'readme' && folderStruct.files.readmeContent}
              {selectedFile === 'metadata' && folderStruct.files.metadataContent}
            </pre>
          </div>
        )}

      </div>

    </div>
  );
};
