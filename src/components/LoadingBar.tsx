import React, { useEffect, useState } from 'react';

interface Props {
  loading: boolean;
}

function LoadingBar({ loading }: Props) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (loading) {
      setWidth(0);
      const timer = setTimeout(() => setWidth(70), 100);
      return () => clearTimeout(timer);
    } else {
      setWidth(100);
      const timer = setTimeout(() => setWidth(0), 400);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (width === 0) return null;

  return (
    <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        height: 10,
        zIndex: 1000, 
        background: '#E5E7EB' 
    }}>
    <div style={{
          height: '100%',
        width: `${width}%`,
        background: '#4F46E5',
        transition: loading ? 'width 1.5s ease-out' : 'width 0.3s ease-in',
        borderRadius: '0 4px 4px 0',
        }} />
    </div>
    );
}

export default LoadingBar;