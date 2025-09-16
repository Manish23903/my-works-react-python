// // src/components/EmployeeTable/AddRowForm.jsx
// import React from 'react';

// export function AddRowForm({
//   rows,
//   empno,
//   newRow,
//   onChangeField,
//   validationErrors,
//   onAdd,
//   onCancel,
// }) {
//   if (!rows?.length) return null;

//   const tableStyle = { borderCollapse: 'collapse', width: '100%', marginTop: '1rem' };
//   const tdThStyle = {
//     padding: '10px',
//     textAlign: 'left',
//     verticalAlign: 'top',
//     whiteSpace: 'normal',
//     wordWrap: 'break-word',
//     maxWidth: '200px',
//   };
//   const inputStyle = {
//     padding: '8px',
//     fontSize: '14px',
//     width: '100%',
//     boxSizing: 'border-box',
//     whiteSpace: 'pre-wrap',
//     overflowWrap: 'break-word',
//   };
//   const errorStyle = { color: 'red', fontSize: '0.9rem', marginTop: '0.25rem' };
//   const buttonStyle = {
//     backgroundColor: '#6a1b9a',
//     color: 'white',
//     padding: '8px 16px',
//     border: 'none',
//     borderRadius: '5px',
//     cursor: 'pointer',
//   };

//   const headers = Object.keys(rows || {}).filter((k) => k !== 'ROW_ID');

//   return (
//     <>
//       <h3>Add New Row</h3>
//       <table style={tableStyle} border="1">
//         <thead>
//           <tr>
//             {headers.map((key) => (
//               <th key={key} style={tdThStyle}>{key}</th>
//             ))}
//             <th style={tdThStyle}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             {headers.map((key) => (
//               <td key={key} style={tdThStyle}>
//                 {key === 'EMPNO' ? (
//                   <input value={empno} disabled style={{ ...inputStyle, backgroundColor: '#eee' }} />
//                 ) : (
//                   <>
//                     <textarea
//                       value={newRow[key] || ''}
//                       onChange={(e) => onChangeField(key, e.target.value)}
//                       style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
//                       placeholder={key === 'event_date' ? 'DD-MM-YYYY' : ''}
//                     />
//                     {validationErrors[key] && <div style={errorStyle}>{validationErrors[key]}</div>}
//                   </>
//                 )}
//               </td>
//             ))}
//             <td style={tdThStyle}>
//               <div style={{ display: 'flex', gap: '0.5rem' }}>
//                 <button onClick={onAdd} style={buttonStyle}>Add</button>
//                 <button onClick={onCancel} style={{ ...buttonStyle, backgroundColor: '#f44336' }}>Cancel</button>
//               </div>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </>
//   );
// }

// // src/components/EmployeeTable/AddRowForm.jsx
// import React from 'react';

// export function AddRowForm({
//   columns, // Use the explicit columns prop
//   empno,
//   newRow,
//   onChangeField,
//   validationErrors,
//   onAdd,
//   onCancel,
// }) {
//   if (!columns?.length) return null;

//   // ... (all style objects remain the same) ...
//   const tableStyle = { borderCollapse: 'collapse', width: '100%', marginTop: '1rem' };
//   const tdThStyle = { padding: '10px', textAlign: 'left', verticalAlign: 'top', whiteSpace: 'normal', wordWrap: 'break-word', maxWidth: '200px' };
//   const inputStyle = { padding: '8px', fontSize: '14px', width: '100%', boxSizing: 'border-box' };
//   const errorStyle = { color: 'red', fontSize: '0.9rem', marginTop: '0.25rem' };
//   const buttonStyle = { backgroundColor: '#6a1b9a', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '5px', cursor: 'pointer' };

//   // Use the passed-in columns for the headers
//   const headers = columns;

//   return (
//     <>
//       <h3 style={{ marginTop: '2rem' }}>Add New Row</h3>
//       <table style={tableStyle} border="1">
//         <thead>
//           <tr>
//             {headers.map((key) => (
//               <th key={key} style={tdThStyle}>{key}</th>
//             ))}
//             <th style={tdThStyle}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             {headers.map((key) => (
//               <td key={key} style={tdThStyle}>
//                 {key === 'EMPNO' ? (
//                   <input value={empno} disabled style={{ ...inputStyle, backgroundColor: '#eee' }} />
//                 ) : (
//                   <>
//                     <textarea
//                       value={newRow[key] || ''}
//                       onChange={(e) => onChangeField(key, e.target.value)}
//                       style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
//                       placeholder={key === 'event_date' ? 'DD-MM-YYYY' : ''}
//                     />
//                     {validationErrors[key] && <div style={errorStyle}>{validationErrors[key]}</div>}
//                   </>
//                 )}
//               </td>
//             ))}
//             <td style={tdThStyle}>
//               <div style={{ display: 'flex', gap: '0.5rem' }}>
//                 <button onClick={onAdd} style={buttonStyle}>Add</button>
//                 <button onClick={onCancel} style={{ ...buttonStyle, backgroundColor: '#f44336' }}>Cancel</button>
//               </div>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </>
//   );
// }

// src/components/EmployeeTable/AddRowForm.jsx

import React, { useEffect, useState } from 'react';
import { getDesignations, getDepartments } from '../../api/employeeApi';

export function AddRowForm({
  columns,
  empno,
  newRow,
  onChangeField,
  validationErrors,
  onAdd,
  onCancel,
  isDataLoaded,
}) {
  // --- NEW: State for dropdown options ---
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const disabledTooltip = "Please search for an employee to enable this form";

  // --- NEW: Fetch dropdown data from backend on component load ---
  useEffect(() => {
    const loadDropdowns = async () => {
      try {
        const [desigs, depts] = await Promise.all([
          getDesignations(),
          getDepartments(),
        ]);
        setDesignations(desigs);
        setDepartments(depts);
      } catch (error) {
        console.error('Failed to load dropdown options:', error);
      }
    };
    loadDropdowns();
  }, []); // Empty dependency array ensures this runs only once

  if (!columns?.length) return null;

  // Style objects remain the same...
  const tableStyle = { borderCollapse: 'collapse', width: '100%', marginTop: '1rem' };
  const tdThStyle = { padding: '10px', textAlign: 'left', verticalAlign: 'top', whiteSpace: 'normal', wordWrap: 'break-word', maxWidth: '200px' };
  const inputStyle = { padding: '8px', fontSize: '14px', width: '100%', boxSizing: 'border-box' };
  const errorStyle = { color: 'red', fontSize: '0.9rem', marginTop: '0.25rem' };
  const buttonStyle = { backgroundColor: '#6a1b9a', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '5px', cursor: 'pointer' };

  const headers = columns;

  return (
    <>
      <h3 style={{ marginTop: '2rem' }}>Add New Row</h3>
      <table style={tableStyle} border="1">
        <thead>
          <tr>
            {headers.map((key) => <th key={key} style={tdThStyle}>{key}</th>)}
            <th style={tdThStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            {headers.map((key) => (
              <td key={key} style={tdThStyle}>
                {key === 'EMPNO' ? (
                  <input value={empno} disabled style={{ ...inputStyle, backgroundColor: '#eee' }} />
                
                // --- MODIFIED: Render a dropdown for designation_name ---
                ) : key === 'Designation' ? (
                  <select
                    value={newRow[key] || ''}
                    onChange={(e) => onChangeField(key, e.target.value)}
                    style={inputStyle}
                  >
                    <option value="">Select Designation</option>
                    {designations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>

                // --- MODIFIED: Render a dropdown for department_name ---
                ) : key === 'Department' ? (
                  <select
                    value={newRow[key] || ''}
                    onChange={(e) => onChangeField(key, e.target.value)}
                    disabled={!isDataLoaded}
                    style={inputStyle}
                  >
                    <option value="">Select Department</option>
                    {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>

                // --- Fallback for all other fields ---
                ) : (
                  <textarea
                    value={newRow[key] || ''}
                    onChange={(e) => onChangeField(key, e.target.value)}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
                    disabled={!isDataLoaded}
                    placeholder={key === 'Event_date' ? 'DD-MM-YYYY' : ''}
                  />
                )}
                {validationErrors[key] && <div style={errorStyle}>{validationErrors[key]}</div>}
              </td>
            ))}
            <td style={tdThStyle}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={onAdd} style={buttonStyle}>Add</button>
                <button onClick={onCancel} style={{ ...buttonStyle, backgroundColor: '#f44336' }}>Cancel</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
