// // src/components/EmployeeTable/EditableTable.jsx
// import React from 'react';

// export function EditableTable({
//   rows,
//   columns,
//   editableRows,
//   onToggleEditable,
//   onCellChange,
//   onUpdateRow,
//   onShowAddRow,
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
//   const buttonStyle = {
//     backgroundColor: '#4CAF50',
//     color: 'white',
//     padding: '8px 16px',
//     border: 'none',
//     borderRadius: '5px',
//     cursor: 'pointer',
//   };

//   // const headers = Object.keys(rows || {}).filter((k) => k !== 'ROW_ID');
//   const headers = columns;
//   return (
//     <>
//       <h3>Editable Records</h3>
//       <table style={tableStyle} border="1">
//         <thead>
//           <tr>
//             <th style={tdThStyle}>Edit</th>
//             {headers.map((key) => (
//               <th key={key} style={tdThStyle}>{key}</th>
//             ))}
//             <th style={tdThStyle}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row, idx) => (
//             <tr key={row.ROW_ID}>
//               <td style={tdThStyle}>
//                 <input
//                   type="checkbox"
//                   checked={!!editableRows[row.ROW_ID]}
//                   onChange={() => onToggleEditable(row.ROW_ID)}
//                 />
//               </td>
//               {Object.entries(row)
//                 .filter(([key]) => key !== 'ROW_ID')
//                 .map(([key, value]) => (
//                   <td key={key} style={tdThStyle}>
//                     {editableRows[row.ROW_ID] && key !== 'EMPNO' ? (
//                       <textarea
//                         value={value ?? ''}
//                         onChange={(e) => onCellChange(idx, key, e.target.value)}
//                         style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
//                       />
//                     ) : (
//                       <input value={value ?? ''} disabled style={inputStyle} />
//                     )}
//                   </td>
//                 ))}
//               <td style={tdThStyle}>
//                 <button
//                   disabled={!editableRows[row.ROW_ID]}
//                   onClick={() => onUpdateRow(row)}
//                   style={buttonStyle}
//                 >
//                   Update
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
//         <button
//           onClick={onShowAddRow}
//           style={{ ...buttonStyle, backgroundColor: '#6a1b9a' }}
//         >
//           Add Row
//         </button>
//       </div>
//     </>
//   );
// }

// import React from 'react';


// export function EditableTable({
//   columns,
//   rows,
//   editableRows,
//   onToggleEditable,
//   onCellChange,
//   onUpdateRow,
//   onShowAddRow,
// }) {
//   // Guard clause: Don't render the component if there are no columns or rows to display.
//   if (!columns?.length || !rows?.length) {
//     return null;
//   }

//   // --- Reusable Styles ---
//   const tableStyle = {
//     borderCollapse: 'collapse',
//     width: '100%',
//     marginTop: '1rem',
//     border: '1px solid #ddd',
//     boxShadow: '0 2px 3px rgba(0,0,0,0.1)',
//   };

//   const tdThStyle = {
//     padding: '12px',
//     textAlign: 'left',
//     verticalAlign: 'top',
//     whiteSpace: 'normal',
//     wordWrap: 'break-word',
//     maxWidth: '200px',
//     border: '1px solid #ddd',
//   };

//   const headerStyle = {
//     ...tdThStyle,
//     backgroundColor: '#f8f8f8',
//     fontWeight: 'bold',
//   };

//   const inputStyle = {
//     padding: '8px',
//     fontSize: '14px',
//     width: '100%',
//     boxSizing: 'border-box',
//     border: '1px solid #ccc',
//     borderRadius: '4px',
//   };

//   const buttonStyle = {
//     backgroundColor: '#4CAF50',
//     color: 'white',
//     padding: '8px 16px',
//     border: 'none',
//     borderRadius: '5px',
//     cursor: 'pointer',
//   };

//   // --- Component Render ---
//   return (
//     <>
//       <h3>Editable Records</h3>
//       <table style={tableStyle}>
//         <thead>
//           <tr>
//             <th style={headerStyle}>Edit</th>
//             {/* Use the explicit `columns` prop to generate headers in a predictable order. */}
//             {columns.map((key) => (
//               <th key={key} style={headerStyle}>
//                 {key}
//               </th>
//             ))}
//             <th style={headerStyle}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row, idx) => (
//             <tr key={row.ROW_ID}>
//               <td style={tdThStyle}>
//                 <input
//                   type="checkbox"
//                   checked={!!editableRows[row.ROW_ID]}
//                   onChange={() => onToggleEditable(row.ROW_ID)}
//                 />
//               </td>
//               {/* Iterate over the `columns` array to ensure cells are rendered in the correct order. */}
//               {columns.map((key) => (
//                 <td key={`${row.ROW_ID}-${key}`} style={tdThStyle}>
//                   {editableRows[row.ROW_ID] && key !== 'EMPNO' ? (
//                     <textarea
//                       value={row[key] ?? ''} // Use nullish coalescing to handle null/undefined values gracefully.
//                       onChange={(e) => onCellChange(idx, key, e.target.value)}
//                       style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
//                     />
//                   ) : (
//                     <input
//                       value={row[key] ?? ''}
//                       disabled
//                       style={{ ...inputStyle, backgroundColor: '#f9f9f9' }}
//                     />
//                   )}
//                 </td>
//               ))}
//               <td style={tdThStyle}>
//                 <button
//                   disabled={!editableRows[row.ROW_ID]}
//                   onClick={() => onUpdateRow(row)}
//                   style={buttonStyle}
//                 >
//                   Update
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
//         <button
//           onClick={onShowAddRow}
//           style={{ ...buttonStyle, backgroundColor: '#6a1b9a' }}
//         >
//           Add Row
//         </button>
//       </div>
//     </>
//   );
// }



// // src/components/EmployeeTable/EditableTable.jsx
// import React from 'react';

// export function EditableTable({
//   columns,
//   rows,
//   editableRows,
//   designations,
//   departments,
//   onToggleEditable,
//   onCellChange,
//   onUpdateRow,
//   onShowAddRow,
//   isAddRowFormVisible, // New prop to control button visibility
// }) {
//   if (!columns?.length || !rows?.length) return null;

//   // ... (all style objects remain the same) ...
//   const tableStyle = { borderCollapse: 'collapse', width: '100%', marginTop: '1rem' };
//   const tdThStyle = { padding: '10px', textAlign: 'left', verticalAlign: 'top', whiteSpace: 'normal', wordWrap: 'break-word', maxWidth: '200px' };
//   const headerStyle = { ...tdThStyle, backgroundColor: '#f8f8f8', fontWeight: 'bold' };
//   const inputStyle = { padding: '8px', fontSize: '14px', width: '100%', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' };
//   const buttonStyle = { backgroundColor: '#4CAF50', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '5px', cursor: 'pointer' };

//   return (
//     <>
//       <h3>Editable Records</h3>
//       <table style={tableStyle}>
//         <thead>
//           <tr>
//             <th style={headerStyle}>Edit</th>
//             {columns.map((key) => (
//               <th key={key} style={headerStyle}>{key}</th>
//             ))}
//             <th style={headerStyle}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row, idx) => (
//             <tr key={row.ROW_ID}>
//               <td style={tdThStyle}>
//                 <input
//                   type="checkbox"
//                   checked={!!editableRows[row.ROW_ID]}
//                   onChange={() => onToggleEditable(row.ROW_ID)}
//                 />
//               </td>
//               {columns.map((key) => (
//                 <td key={`${row.ROW_ID}-${key}`} style={tdThStyle}>
//                   {editableRows[row.ROW_ID] && key !== 'EMPNO' ? (
//                     // --- RECTIFICATION: Conditional rendering for dropdowns ---
//                     key === 'Designation' ? (
//                       <select
//                         value={row[key] || ''}
//                         onChange={(e) => onCellChange(idx, key, e.target.value)}
//                         style={inputStyle}
//                       >
//                         <option value="">Select Designation</option>
//                         {designations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
//                       </select>
//                     ) : key === 'Department' ? (
//                       <select
//                         value={row[key] || ''}
//                         onChange={(e) => onCellChange(idx, key, e.target.value)}
//                         style={inputStyle}
//                       >
//                         <option value="">Select Department</option>
//                         {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
//                       </select>
//                     ) : (
//                       // Fallback to textarea for other fields like Event, Grade, etc.
//                       <textarea
//                         value={row[key] ?? ''}
//                         onChange={(e) => onCellChange(idx, key, e.target.value)}
//                         style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
//                       />
//                     )
//                   ) : (
//                     // Non-editable display
//                     <input value={row[key] ?? ''} disabled style={{ ...inputStyle, backgroundColor: '#f9f9f9' }} />
//                   )}
//                 </td>
//               ))}
//               <td style={tdThStyle}>
//                 <button
//                   disabled={!editableRows[row.ROW_ID]}
//                   onClick={() => onUpdateRow(row)}
//                   style={buttonStyle}
//                 >
//                   Update
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Conditionally render the "Add Row" button */}
//       {!isAddRowFormVisible && (
//         <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
//           <button
//             onClick={onShowAddRow}
//             style={{ ...buttonStyle, backgroundColor: '#6a1b9a' }}
//           >
//             Add Row
//           </button>
//         </div>
//       )}
//     </>
//   );
// }

// src/components/EmployeeTable/EditableTable.jsx
import React from 'react';

export function EditableTable({
  columns,
  rows,
  editableRows,
  editingRowsData,
  designations,
  departments,
  onToggleEditable,
  onCellChange,
  onUpdateRow,
  onShowAddRow,
  isAddRowFormVisible,
  isDataLoaded,
}) {
  if (!columns?.length || !rows?.length) return null;

  // Your style objects...
  const tableStyle = { borderCollapse: 'collapse', width: '100%', marginTop: '1rem' };
  const tdThStyle = { padding: '10px', textAlign: 'left', verticalAlign: 'top', whiteSpace: 'normal', wordWrap: 'break-word', maxWidth: '200px' };
  const headerStyle = { ...tdThStyle, backgroundColor: '#f8f8f8', fontWeight: 'bold' };
  const inputStyle = { padding: '8px', fontSize: '14px', width: '100%', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' };
  const buttonStyle = { backgroundColor: '#4CAF50', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '5px', cursor: 'pointer' };

  return (
    <>
      <h3>Editable Records</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headerStyle}>Edit</th>
            {columns.map((key) => <th key={key} style={headerStyle}>{key}</th>)}
            <th style={headerStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const isEditing = !!editableRows[row.ROW_ID];
            // If editing, use the temporary data; otherwise, use the original row data.
            const dataToDisplay = isEditing ? editingRowsData[row.ROW_ID] : row;
            const disabledTooltip = "Please search for an employee to enable actions";
            const editTooltip = "Click the 'Edit' checkbox to make changes";
            return (
              <tr key={row.ROW_ID}>
                <td style={tdThStyle}>
                  <input
                    type="checkbox"
                    checked={isEditing}
                    onChange={() => onToggleEditable(row.ROW_ID)}
                    disabled={!isDataLoaded}
                    title={!isDataLoaded ? disabledTooltip : "Toggle Edit Mode"}
                    style={{ cursor: !isDataLoaded ? 'not-allowed' : 'pointer' }}
                  />
                </td>
                {columns.map((key) => (
                  <td key={`${row.ROW_ID}-${key}`} style={tdThStyle}>
                    {isEditing && key !== 'EMPNO' ? (
                      key === 'Designation' ? (
                        <select
                          value={dataToDisplay?.[key] || ''}
                          onChange={(e) => onCellChange(row.ROW_ID, key, e.target.value)}
                          disabled={!isDataLoaded || !isEditing}
                          style={inputStyle}
                        >
                          <option value="">Select Designation</option>
                          {designations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                        </select>
                      ) : key === 'Department' ? (
                        <select
                          value={dataToDisplay?.[key] || ''}
                          onChange={(e) => onCellChange(row.ROW_ID, key, e.target.value)}
                          
                          style={inputStyle}
                        >
                          <option value="">Select Department</option>
                          {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                        </select>
                      ) : (
                        <textarea
                          value={dataToDisplay?.[key] ?? ''}
                          onChange={(e) => onCellChange(row.ROW_ID, key, e.target.value)}
                          disabled={!isDataLoaded || !isEditing || key === 'EMPNO'}
                          style={{ ...inputStyle, resize: 'vertical', minHeight: '40px' }}
                        />
                      )
                    ) : (
                      <input
                        value={row[key] ?? ''}
                        disabled
                        style={{ ...inputStyle, backgroundColor: '#f9f9f9' }}
                      />
                    )}
                  </td>
                ))}
                <td style={tdThStyle}>
                  <button
                    disabled={!isDataLoaded || !isEditing}
                    onClick={() => onUpdateRow(row.ROW_ID)} // Pass only the ID
                    title={!isEditing ? editTooltip : "Save changes"}
                    style={{ 
                      ...buttonStyle,
                      cursor: !isEditing ? 'not-allowed' : 'pointer',
                      opacity: !isEditing ? 0.6 : 1
                    }}
                  >
                    Update
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      
      
      {/* {!isAddRowFormVisible && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button
            onClick={onShowAddRow}
            style={{ ...buttonStyle, backgroundColor: '#6a1b9a' }}
            disabled={!isDataLoaded}
          >
            Add Row
          </button>
        </div>
      )} */}
    </>
  );
}
