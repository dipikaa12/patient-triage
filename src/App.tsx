import React, { useState } from 'react';
import MessageInput from './components/MessageInput';
import TriageResult from './components/TriageResult';
import HistoryList from './components/HistoryList';
import LoadingBar from './components/LoadingBar';
import { analyzeMessage, TriageResult as TriageResultData } from './services/triage';

interface TriageSession {
  id: number;
  message: string;
  result: TriageResultData;
  timestamp: Date;
}

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResultData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<TriageSession[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const triage = await analyzeMessage(message);
      setResult(triage);
      setHistory(prev => [
        { id: Date.now(), message, result: triage, timestamp: new Date() },
        ...prev,
      ]);
      setSelectedId(null);
    } catch (err) {
      setError('Something went wrong analyzing this message. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleSelectSession(session: TriageSession) {
    setResult(session.result);
    setMessage(session.message);
    setSelectedId(session.id);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      <LoadingBar loading={loading} />

      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '16px 24px' }}>
        <div style={{ maxWidth: 780, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#111' }}>Patient Triage</h1>
            <p style={{ margin: 0, fontSize: 13, color: '#6B7280' }}>Care coordination assistant</p>
          </div>
          {history.length > 0 && (
            <span style={{ fontSize: 13, color: '#6B7280' }}>
              {history.filter(s => s.result.urgency_level === 'high').length} high priority today
            </span>
          )}
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '2rem 24px' }}>
        <MessageInput
          message={message}
          onChange={setMessage}
          onSubmit={handleSubmit}
          loading={loading}
        />
        {error && (
          <p style={{ color: '#A32D2D', background: '#FCEBEB', padding: '12px 14px', borderRadius: 8, fontSize: 14 }}>
            {error}
          </p>
        )}
        {result && <TriageResult result={result} />}
        {history.length > 0 && (
          <HistoryList
            history={history}
            onSelect={handleSelectSession}
            selectedId={selectedId}
          />
        )}
      </div>
    </div>
  );
}

export default App;