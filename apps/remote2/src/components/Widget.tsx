import React, { useState } from 'react';

interface WidgetProps {
  title?: string;
}

export default function Widget({ title = 'Remote2 Widget' }: WidgetProps) {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        border: '2px solid #7c3aed',
        borderRadius: '8px',
        padding: '1.5rem',
        maxWidth: '400px',
        fontFamily: 'sans-serif',
        background: '#faf5ff',
      }}
    >
      <h3 style={{ margin: '0 0 1rem', color: '#7c3aed' }}>
        {title}
      </h3>
      <p style={{ margin: '0 0 1rem', color: '#555' }}>
        Rendered from <strong>remote2</strong> (webpack + React)
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          onClick={() => setCount((c) => c - 1)}
          style={btnStyle}
        >
          −
        </button>
        <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>{count}</span>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={btnStyle}
        >
          +
        </button>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  padding: '0.4rem 0.9rem',
  background: '#7c3aed',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '1.1rem',
};
