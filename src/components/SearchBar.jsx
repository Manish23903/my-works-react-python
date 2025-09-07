// src/components/SearchBar.jsx
import React from 'react';

export function SearchBar({ empno, setEmpno, onSearch, loading, onAddNewEmployee }) {
  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px 20px',
    margin: '0.5rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch();
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
      <input
        value={empno}
        onChange={(e) => setEmpno(e.target.value.trim())}
        onKeyDown={handleKeyDown}
        placeholder="Enter EMPNO (e.g., K000111)"
        style={{
          padding: '0.5rem',
          width: '250px',
          fontSize: '1rem',
          borderRadius: '5px',
          border: '1px solid #ccc',
        }}
      />
      <button onClick={onSearch} style={buttonStyle} disabled={loading}>
        {loading ? 'Loading...' : 'Search'}
      </button>
      <button
        onClick={onAddNewEmployee}
        style={{ ...buttonStyle, backgroundColor: '#ff9800' }}
      >
        Add New Employee
      </button>
    </div>
  );
}
