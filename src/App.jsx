// // src/App.jsx
// import React, { useEffect, useState } from 'react';
// import { SearchBar } from './components/SearchBar';
// import { SuccessToast } from './components/SuccessToast';
// import { EditableTable } from './components/EmployeeTable/EditableTable';
// import { AddRowForm } from './components/EmployeeTable/AddRowForm';
// import { NewEmployeeModal } from './components/NewEmployee/NewEmployeeModal';
// import { useDebounce } from './hooks/useDebounce';
// import { useEditableRows } from './hooks/useEditableRows';
// import {
//   addCareerRow,
//   getEmployee,
//   openEmployeePdf,
//   searchEmployees,
//   updateEmployeeRow,
// } from './api/employeeApi';
// import { buildRequiredErrors, cleanDDMMYYYY, isValidDDMMYYYY } from './utils/validation';

// const requiredAddRowFields = ['Event', 'event_date', 'Grade', 'Designation', 'Department', 'Unit'];

// export default function App() {
//   const [empno, setEmpno] = useState('');
//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [columns, setColumns] = useState([]); // New state for columns
//   // Editable state
//   const { editableRows, toggleEditable } = useEditableRows(rows, setRows);

//   // Add-row state
//   const [showAddRow, setShowAddRow] = useState(false);
//   const [newRow, setNewRow] = useState({});
//   const [validationErrors, setValidationErrors] = useState({});
  
  
//   // Toast and modal
//   const [successMessage, setSuccessMessage] = useState('');
//   const [showNewEmployeeForm, setShowNewEmployeeForm] = useState(false);

//   const debouncedEmpno = useDebounce(empno, 300);

//   const showSuccessMessage = (message) => {
//     setSuccessMessage(message);
//     setTimeout(() => setSuccessMessage(''), 3000);
//   };

// // Live partial search
//   useEffect(() => {
//     const doLiveSearch = async () => {
//       // ...
//       try {
//         const data = await searchEmployees(debouncedEmpno);
//         if (data && Array.isArray(data.rows)) {
//           setColumns(data.columns || []);
//           setRows(data.rows);
//           setShowAddRow(false);
//         }
//       } catch (err) { /* ... */ }
//     };
//     doLiveSearch();
//   }, [debouncedEmpno]);
  

//   // Exact search by button/Enter
//   const fetchData = async () => {
//     // ...
//     try {
//       const data = await getEmployee(empno);
//       if (data && Array.isArray(data.rows)) {
//         setColumns(data.columns || []);
//         setRows(data.rows);
//         setShowAddRow(false);
//       } else {
//         setColumns([]);
//         setRows([]);
//         alert(data.error || 'No data found.');
//       }
//     } catch (err) {
//       alert('Fetch error: ' + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };


//   const handleCellChange = (index, key, value) => {
//     const updated = [...rows];
//     updated[index][key] = value;
//     setRows(updated);
//   };

//   const handleUpdateRow = async (row) => {
//     if (row.event_date) {
//       const cleaned = cleanDDMMYYYY(row.event_date);
//       if (cleaned && !isValidDDMMYYYY(cleaned)) {
//         alert('event_date must be in DD-MM-YYYY format.');
//         return;
//       }
//       row.event_date = cleaned;
//     }
//     try {
//       const data = await updateEmployeeRow(row);
//       showSuccessMessage(data.message || 'Row updated successfully');
//       fetchData();
//     } catch (err) {
//       alert('Error updating: ' + err.message);
//     }
//   };

//   const handleNewRowChange = (key, value) => {
//     const cleaned = key === 'event_date' ? cleanDDMMYYYY(value) : value;
//     const updated = { ...newRow, [key]: cleaned, EMPNO: empno };
//     setNewRow(updated);

//     const errors = { ...validationErrors };
//     if (!cleaned.trim()) {
//       errors[key] = `${key} is required.`;
//     } else if (key === 'event_date' && !isValidDDMMYYYY(cleaned)) {
//       errors[key] = 'event_date must be in DD-MM-YYYY format.';
//     } else {
//       delete errors[key];
//     }
//     setValidationErrors(errors);
//   };

//   const addNewRow = async () => {
//     if (!empno) {
//       alert('EMPNO is required before adding a row');
//       return;
//     }
//     const errors = buildRequiredErrors(requiredAddRowFields, newRow, ['event_date']);
//     if (Object.keys(errors).length > 0) {
//       setValidationErrors(errors);
//       return;
//     }
//     try {
//       const payload = { ...newRow, EMPNO: empno };
//       const data = await addCareerRow(payload);
//       showSuccessMessage(data.message || 'Row added successfully');
//       setNewRow({});
//       setShowAddRow(false);
//       setValidationErrors({});
//       fetchData();
//     } catch (err) {
//       alert('Error adding row: ' + err.message);
//     }
//   };

//   const downloadPDF = () => {
//     if (!empno) {
//       alert('EMPNO is required to download PDF');
//       return;
//     }
//     try {
//       openEmployeePdf(empno);
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
//       <h2 style={{ textAlign: 'center' }}>Employee Career History Management</h2>

//       <SearchBar
//         empno={empno}
//         setEmpno={(v) => { setEmpno(v); }}
//         onSearch={fetchData}
//         loading={loading}
//         onAddNewEmployee={() => {
//           setShowNewEmployeeForm(true);
//           setEmpno('');
//           setRows([]);
//         }}
//       />

//       <SuccessToast message={successMessage} />

//       {rows.length > 0 && (
//         <>
//           <EditableTable
//             columns={columns}
//             rows={rows}
//             editableRows={editableRows}
//             onToggleEditable={toggleEditable}
//             onCellChange={handleCellChange}
//             onUpdateRow={handleUpdateRow}
//             onShowAddRow={() => setShowAddRow(true)}
//           />

//           {showAddRow && (
//             <AddRowForm
//               rows={rows}
//               columns={columns}
//               empno={empno}
//               newRow={newRow}
//               onChangeField={handleNewRowChange}
//               validationErrors={validationErrors}
//               onAdd={addNewRow}
//               onCancel={() => {
//                 setShowAddRow(false);
//                 setNewRow({});
//                 setValidationErrors({});
//               }}
//             />
//           )}

//           <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
//             <button
//               onClick={downloadPDF}
//               style={{
//                 backgroundColor: '#2196F3',
//                 color: 'white',
//                 padding: '10px 20px',
//                 border: 'none',
//                 borderRadius: '5px',
//                 cursor: 'pointer',
//               }}
//             >
//               Download PDF
//             </button>
//           </div>
//         </>
//       )}

//       <NewEmployeeModal
//         open={showNewEmployeeForm}
//         onClose={() => setShowNewEmployeeForm(false)}
//         onSuccess={(msg) => showSuccessMessage(msg)}
//       />
//     </div>
//   );
// }


// src/App.jsx
import React, { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { SuccessToast } from './components/SuccessToast';
import { EditableTable } from './components/EmployeeTable/EditableTable';
import { AddRowForm } from './components/EmployeeTable/AddRowForm';
import { NewEmployeeModal } from './components/NewEmployee/NewEmployeeModal';
import { useDebounce } from './hooks/useDebounce';
import { useEditableRows } from './hooks/useEditableRows';
import {
  addCareerRow,
  getEmployee,
  openEmployeePdf,
  searchEmployees,
  updateEmployeeRow,
} from './api/employeeApi';
import { buildRequiredErrors, cleanDDMMYYYY, isValidDDMMYYYY } from './utils/validation';

const requiredAddRowFields = ['Event', 'event_date', 'Grade', 'Designation', 'Department', 'Unit'];

export default function App() {
  const [empno, setEmpno] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [columns, setColumns] = useState([]);
  const { editableRows, toggleEditable } = useEditableRows(rows, setRows);

  // This state now controls both the form and the button's visibility
  const [showAddRowForm, setShowAddRowForm] = useState(false);
  const [newRow, setNewRow] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [showNewEmployeeForm, setShowNewEmployeeForm] = useState(false);
  const debouncedEmpno = useDebounce(empno, 300);

  const showSuccessMessage = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // --- Data Fetching ---
  // In src/App.jsx

const fetchData = async (targetEmpno) => {
  const empnoToFetch = targetEmpno || empno;

  // --- START: Frontend Validation ---
  if (!empnoToFetch) {
    alert('EMPNO is required.');
    return;
  }

  // Example: Let's say an EMPNO must be at least 4 characters long.
  if (empnoToFetch.length < 4) {
    alert('Please type the employee number properly. It seems too short.');
    return;
  }
  // --- END: Frontend Validation ---

  setLoading(true);
  try {
    const data = await getEmployee(empnoToFetch);
    if (data && data.rows && data.rows.length > 0) {
      setColumns(data.columns || []);
      setRows(data.rows);
      setShowAddRowForm(false);
    } else {
      // This handles the "EMP NO not found" case from the backend.
      setColumns([]);
      setRows([]);
      alert(`Employee with EMPNO "${empnoToFetch}" not found.`);
    }
  } catch (err) {
    alert('Fetch error: ' + err.message);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    const doLiveSearch = async () => {
        if (!debouncedEmpno) {
            setRows([]);
            setColumns([]);
            return;
        }
      try {
        const data = await searchEmployees(debouncedEmpno);
        if (data && Array.isArray(data.rows)) {
          setColumns(data.columns || []);
          setRows(data.rows);
          setShowAddRowForm(false);
        }
      } catch (err) {
        // Silent failure for live search
      }
    };
    doLiveSearch();
  }, [debouncedEmpno]);

  // --- Event Handlers ---
  const handleCellChange = (index, key, value) => {
    const updated = [...rows];
    updated[index][key] = value;
    setRows(updated);
  };

  const handleUpdateRow = async (row) => {
    // ... (logic is correct)
    if (row.event_date) {
      const cleaned = cleanDDMMYYYY(row.event_date);
      if (cleaned && !isValidDDMMYYYY(cleaned)) {
        alert('event_date must be in DD-MM-YYYY format.');
        return;
      }
      row.event_date = cleaned;
    }
    try {
      const data = await updateEmployeeRow(row);
      showSuccessMessage(data.message || 'Row updated successfully');
      fetchData(row.EMPNO);
    } catch (err) {
      alert('Error updating: ' + err.message);
    }
  };

  const handleNewRowChange = (key, value) => {
    // ... (logic is correct)
    const cleaned = key === 'event_date' ? cleanDDMMYYYY(value) : value;
    const updated = { ...newRow, [key]: cleaned, EMPNO: empno };
    setNewRow(updated);

    const errors = { ...validationErrors };
    if (!cleaned.trim()) {
      errors[key] = `${key} is required.`;
    } else if (key === 'event_date' && !isValidDDMMYYYY(cleaned)) {
      errors[key] = 'event_date must be in DD-MM-YYYY format.';
    } else {
      delete errors[key];
    }
    setValidationErrors(errors);
  };

  const addNewRow = async () => {
    // ... (validation logic is correct)
    try {
      const payload = { ...newRow, emp_no: empno };
      const data = await addCareerRow(payload);
      showSuccessMessage(data.message || 'Row added successfully');
      setNewRow({});
      setShowAddRowForm(false); // Hide form on success
      setValidationErrors({});
      fetchData(); // Refresh table
    } catch (err) {
      alert('Error adding row: ' + err.message);
    }
  };

  const downloadPDF = () => {
    // ... (logic is correct)
    if (!empno) {
      alert('EMPNO is required to download PDF');
      return;
    }
    try {
      openEmployeePdf(empno);
    } catch (err) {
      alert(err.message);
    }
  };

  // --- Render ---
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center' }}>Employee Career History Management</h2>

      <SearchBar
        empno={empno}
        setEmpno={setEmpno}
        onSearch={() => fetchData()}
        loading={loading}
        onAddNewEmployee={() => setShowNewEmployeeForm(true)}
      />

      <SuccessToast message={successMessage} />

      {rows.length > 0 && (
        <>
          <EditableTable
            columns={columns}
            rows={rows}
            editableRows={editableRows}
            onToggleEditable={toggleEditable}
            onCellChange={handleCellChange}
            onUpdateRow={handleUpdateRow}
            onShowAddRow={() => setShowAddRowForm(true)} // This will now hide the button
            isAddRowFormVisible={showAddRowForm} // Prop to control button visibility
          />

          {showAddRowForm && (
            <AddRowForm
              columns={columns}
              empno={empno}
              newRow={newRow}
              onChangeField={handleNewRowChange}
              validationErrors={validationErrors}
              onAdd={addNewRow}
              onCancel={() => {
                setShowAddRowForm(false); // Hide form and show button again
                setNewRow({});
                setValidationErrors({});
              }}
            />
          )}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button
              onClick={downloadPDF}
              style={{
                backgroundColor: '#2196F3',
                color: 'white',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              Download PDF
            </button>
          </div>
        </>
      )}

      <NewEmployeeModal
        open={showNewEmployeeForm}
        onClose={() => setShowNewEmployeeForm(false)}
        onSuccess={(msg, newEmpno) => {
          showSuccessMessage(msg);
          if (newEmpno) {
            setEmpno(newEmpno);
            fetchData(newEmpno);
          }
        }}
      />
    </div>
  );
}
