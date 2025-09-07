// src/hooks/useEditableRows.js
import { useEffect, useRef, useState } from 'react';

export function useEditableRows(rows, setRows) {
  const [editableRows, setEditableRows] = useState({});
  const originalRowsRef = useRef({});

  useEffect(() => {
    originalRowsRef.current = (Array.isArray(rows) ? rows : []).reduce((acc, r) => {
      acc[r.ROW_ID] = { ...r };
      return acc;
    }, {});
    setEditableRows({});
  }, [rows]);

  const toggleEditable = (rowId) => {
    const isNowEditable = !editableRows[rowId];
    if (!isNowEditable && originalRowsRef.current[rowId]) {
      setRows(prev => prev.map(r => (r.ROW_ID === rowId ? { ...originalRowsRef.current[rowId] } : r)));
    }
    setEditableRows(prev => ({ ...prev, [rowId]: isNowEditable }));
  };

  return { editableRows, toggleEditable, setEditableRows };
}
