// src/components/EmployeeTable/EditableTable.jsx
import React from 'react';

export function EditableTable({
  rows,
  editableRows,
  onToggleEditable,
  onCellChange,
  onUpdateRow,
  onShowAddRow,
}) {
  if (!rows?.length) return null;

  const tableStyle = { borderCollapse: 'collapse', width: '100%', marginTop: '1rem' };
  const tdThStyle = {
    padding: '10px',
    textAlign: 'left',
    verticalAlign: 'top',
    whiteSpace: 'normal',
    wordWrap: 'break-word',
    maxWidth: '200px',
  };
  const inputStyle = {
    padding: '8px',
    fontSize: '14px',
    width: '100%',
    boxSizing: 'border-box',
    whiteSpace: 'pre-wrap',
    overflowWrap: 'break-word',
  };
  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  const headers = Object.keys(rows || {}).filter((k) => k !== 'ROW_ID');

  return (
    <>
      <h3>Editable Records</h3>
      <table style={tableStyle} border="1">
        <thead>
          <tr>
            <th style={tdThStyle}>Edit</th>
            {headers.map((key) => (
              <th key={key} style={tdThStyle}>{key}</th>
            ))}
            <th style={tdThStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={row.ROW_ID}>
              <td style={tdThStyle}>
                <input
                  type="checkbox"
                  checked={!!editableRows[row.ROW_ID]}
                  onChange={() => onToggleEditable(row.ROW_ID)}
                />
              </td>
              {Object.entries(row)
                .filter(([key]) => key !== 'ROW_ID')
                .map(([key, value]) => (
                  <td key={key} style={tdThStyle}>
                    {editableRows[row.ROW_ID] && key !== 'EMPNO' ? (
                      <textarea
                        value={value ?? ''}
                        onChange={(e) => onCellChange(idx, key, e.target.value)}
                        style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
                      />
                    ) : (
                      <input value={value ?? ''} disabled style={inputStyle} />
                    )}
                  </td>
                ))}
              <td style={tdThStyle}>
                <button
                  disabled={!editableRows[row.ROW_ID]}
                  onClick={() => onUpdateRow(row)}
                  style={buttonStyle}
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <button
          onClick={onShowAddRow}
          style={{ ...buttonStyle, backgroundColor: '#6a1b9a' }}
        >
          Add Row
        </button>
      </div>
    </>
  );
}
