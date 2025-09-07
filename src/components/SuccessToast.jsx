// src/components/SuccessToast.jsx
import React from 'react';

export function SuccessToast({ message }) {
  if (!message) return null;
  return (
    <div
      style={{
        position: 'fixed',
        top: '5%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#d4edda',
        color: '#155724',
        padding: '16px 24px',
        borderRadius: '8px',
        border: '2px solid #28a745',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        zIndex: 1000,
        fontWeight: 'bold',
        fontSize: '16px',
        minWidth: '300px',
        textAlign: 'center',
      }}
    >
      {message}
    </div>
  );
}
