import React, { useState } from 'react';
import { Submission } from '../types/codeSync';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface MockInterviewModalProps {
  submission: Submission;
  onClose: () => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const MockInterviewModal: React.FC<MockInterviewModalProps> = ({ submission, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hello Abhishek! I'm your AI Principal Engineer interviewer (simulating Google L6 / Meta E7). I reviewed your accepted ${submission.language} solution for "${submission.problemTitle}" on ${submission.platform}.\n\nTo start off: Can you explain your overall strategy and why you selected ${submission.scorecard?.timeComplexity || 'O(N)'} time complexity?`,
      timestamp: '12:00 PM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const currentInput = input;
    const userMsg: Message = {
      sender: 'user',
      text: currentInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      // Call dynamic backend API endpoint
      const res = await fetch('/api/ai/interview-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: currentInput,
          problemTitle: submission.problemTitle,
          language: submission.language,
          historyCount: newMessages.filter(m => m.sender === 'user').length
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          const aiMsg: Message = {
            sender: 'ai',
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages(prev => [...prev, aiMsg]);
          setIsTyping(false);
          return;
        }
      }
    } catch (err) {
      console.warn('API error, falling back', err);
    }

    // Fallback response
    setTimeout(() => {
      const aiMsg: Message = {
        sender: 'ai',
        text: `As your AI Principal Engineer interviewer, let's keep focusing on "${submission.problemTitle}". How does your ${submission.language} implementation handle integer bounds and edge cases?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      
      <div className="glass-panel" style={{ width: '100%', maxWidth: '750px', height: '650px', display: 'flex', flexDirection: 'column', background: 'var(--bg-secondary)', border: '1px solid var(--border-glow)' }}>
        
        {/* Header */}
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(99, 102, 241, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'var(--grad-primary)', padding: '8px', borderRadius: '10px' }}>
              <Bot size={20} color="#fff" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>AI Principal Engineer Mock Interview</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Session topic: {submission.problemTitle} ({submission.language})
              </p>
            </div>
          </div>

          <button onClick={onClose} className="btn-secondary" style={{ padding: '6px', borderRadius: '50%' }}>
            <X size={18} />
          </button>
        </div>

        {/* Messages Body */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                gap: '12px',
                alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}
            >
              {m.sender === 'ai' && (
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Bot size={16} color="#fff" />
                </div>
              )}

              <div
                style={{
                  background: m.sender === 'user' ? 'var(--grad-primary)' : 'rgba(255, 255, 255, 0.05)',
                  border: m.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  color: '#fff'
                }}
              >
                {m.text.split('\n').map((line, i) => (
                  <p key={i} style={{ marginBottom: i < m.text.split('\n').length - 1 ? '8px' : '0' }}>{line}</p>
                ))}
              </div>

              {m.sender === 'user' && (
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--grad-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <User size={16} color="#fff" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Sparkles size={14} className="animate-glow" color="#c084fc" /> AI Principal Engineer is evaluating your answer...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '12px', background: 'rgba(10, 13, 20, 0.9)' }}>
          <input
            type="text"
            placeholder="Type your interview explanation here..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            style={{ flex: 1, padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '10px', fontSize: '0.9rem' }}
          />
          <button className="btn-primary" onClick={handleSend} style={{ padding: '12px 20px' }}>
            <Send size={16} /> Send
          </button>
        </div>

      </div>

    </div>
  );
};
