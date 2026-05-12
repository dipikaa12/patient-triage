import React from 'react';

interface Props {
  message: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

function MessageInput({ message, onChange, onSubmit, loading }: Props) {
  return (
    <div>
      <label htmlFor="message"><b>Patient Message</b></label>
      <br />
      <textarea
        id="message"
        value={message}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste or type the patient message here..."
        rows={6}
        cols={45}
      />
      <br />
      <button onClick={onSubmit} disabled={!message.trim() || loading}>
        {loading ? 'Analyzing...' : 'Run triage'}
      </button>
    </div>
  );
}

export default MessageInput;

