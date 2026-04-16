'use client';

import React from 'react';

interface ButtonProps {
  label?: string;
  onClick?: () => void;
}

export default function Button({ label = 'Remote Button', onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '0.5rem 1.5rem',
        background: '#0070f3',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '1rem',
      }}
    >
      {label}
    </button>
  );
}
