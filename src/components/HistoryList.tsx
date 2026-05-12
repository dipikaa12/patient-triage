import React from 'react';
import { TriageResult } from '../services/triage';

interface TriageSession {
  id: number;
  message: string;
  result: TriageResult;
  timestamp: Date;
}

interface Props {
  history: TriageSession[];
  onSelect: (session: TriageSession) => void;
  selectedId: number | null;
}

const URGENCY_COLORS = {
  high: { background: '#FCEBEB', border: '2px solid #E24B4A', color: '#A32D2D', dot: '#E24B4A' },
  medium: { background: '#FAEEDA', border: '2px solid #BA7517', color: '#854F0B', dot: '#BA7517' },
  low: { background: '#EAF3DE', border: '2px solid #639922', color: '#3B6D11', dot: '#639922' },
};

function HistoryList({ history, onSelect, selectedId }: Props) {
  if (history.length === 0) return null;

  const sorted = [...history].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.result.urgency_level] - order[b.result.urgency_level];
  });

  return (
    <div style={{ marginTop: '2rem' }}>
      <p style={{ margin: '0 0 12px', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#666' }}>
        Session history ({history.length})
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sorted.map((session) => {
          const urgency = URGENCY_COLORS[session.result.urgency_level];
          const isSelected = session.id === selectedId;

          return (
            <div
              key={session.id}
              onClick={() => onSelect(session)}
              style={{
                padding: '12px 14px',
                borderRadius: 8,
                border: isSelected ? urgency.border : '1px solid #ddd',
                background: isSelected ? urgency.background : '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              {/* Urgency dot */}
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: urgency.dot,
                marginTop: 4,
                flexShrink: 0,
              }} />

              <div style={{ flex: 1, minWidth: 0 }}>
                {/* Message preview */}
                <p style={{
                  margin: '0 0 4px',
                  fontSize: 14,
                  color: '#111',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {session.message}
                </p>
                {/* Urgency + time */}
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    color: urgency.dot,
                  }}>
                    {session.result.urgency_level}
                  </span>
                  <span style={{ fontSize: 11, color: '#999' }}>
                    {session.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HistoryList;