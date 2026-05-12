import React, { useState } from 'react';
import { TriageResult as TriageResultType } from '../services/triage';

interface Props {
  result: TriageResultType;
}

const URGENCY_COLORS = {
  high: { background: '#FCEBEB', border: '2px solid #E24B4A', color: '#A32D2D' },
  medium: { background: '#FAEEDA', border: '2px solid #BA7517', color: '#854F0B' },
  low: { background: '#EAF3DE', border: '2px solid #639922', color: '#3B6D11' },
};

function TriageResult({ result }: Props) {
  const urgencyStyle = URGENCY_COLORS[result.urgency_level];
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState(result.draft_response);

  function handleCopy() {
    navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
   }

  return (
    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      {/* Urgency level */}
      <div style={{ padding: '1rem', borderRadius: '8px', ...urgencyStyle }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Urgency level
        </p>
        <p style={{ margin: '4px 0 0', fontSize: 20, fontWeight: 600, textTransform: 'capitalize' }}>
          {result.urgency_level}
        </p>
        <p style={{ margin: '4px 0 0', fontSize: 14 }}>
          {result.urgency_reason}
        </p>
      </div>

      {result.clinical_signals && (
       <div style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}>
       <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#666' }}>
        Clinical signals extracted
       </p>
       {Object.entries(result.clinical_signals).map(([key, values]) =>
        values.length > 0 ? (
            <div key={key} style={{ marginBottom: 8 }}>
                <p style={{ margin: '0 0 4px', fontSize: 12, color: '#666', textTransform: 'capitalize' }}>
                    {key.replace(/_/g, ' ')}
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                    {values.map((v: string, i: number) => (
                    <li key={i} style={{ fontSize: 14 }}>{v}</li>
                    ))}
                </ul>
            </div>
        ) : null
        )}
        </div>
        )}

      {/* Confidence Indicators and Description */}
      {result.confidence_indicator && (
        <div style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}>
          <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#666' }}>
            Confidence
          </p>
          <p style={{ margin: '4px 0 0', fontSize: 20, fontWeight: 600, textTransform: 'capitalize' }}>
          {result.confidence_indicator}
        </p>
        <p style={{ margin: '4px 0 0', fontSize: 14 }}>
          {result.confidence_description}
        </p>
        </div>
      )}

      {/* Care gap flags */}
      {result.care_gap_flags.length > 0 && (
        <div style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}>
          <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#666' }}>
            Care gap flags
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
            {result.care_gap_flags.map((flag, i) => (
              <li key={i} style={{ fontSize: 14, marginBottom: 4 }}>{flag}</li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Draft response */}
      <div style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#666' }}>
                 Draft response
            </p>
            <button onClick={handleCopy}>
                {copied ? 'Copied!' : 'Copy'}
            </button>
        </div>
        <textarea
        rows={6}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        style={{ width: '100%', fontSize: 14, lineHeight: 1.6, boxSizing: 'border-box' }}
        />
    </div>

    </div>
  );
}

export default TriageResult;