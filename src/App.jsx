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

  // const handleNewRowChange = (key, value) => {
  //   // ... (logic is correct)
  //   const cleaned = key === 'Event_date' ? cleanDDMMYYYY(value) : value;
  //   const updated = { ...newRow, [key]: cleaned, EMPNO: empno };
  //   setNewRow(updated);

  //   const errors = { ...validationErrors };
  //   if (!cleaned.trim()) {
  //     errors[key] = `${key} is required.`;
  //   } else if (key === 'Event_date' && !isValidDDMMYYYY(cleaned)) {
  //     errors[key] = 'Event_date must be in DD-MM-YYYY format.';
  //   } else {
  //     delete errors[key];
  //   }
  //   setValidationErrors(errors);
  // };

  // const addNewRow = async () => {
  //   // ... (validation logic is correct)
  //   try {
  //     const payload = { ...newRow, emp_no: empno };
  //     const data = await addCareerRow(payload);
  //     showSuccessMessage(data.message || 'Row added successfully');
  //     setNewRow({});
  //     setShowAddRowForm(false); // Hide form on success
  //     setValidationErrors({});
  //     fetchData(); // Refresh table
  //   } catch (err) {
  //     alert('Error adding row: ' + err.message);
  //   }
  // };

// src/App.jsx
import React, { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { SuccessToast } from './components/SuccessToast';
import { EditableTable } from './components/EmployeeTable/EditableTable';
import { AddRowForm } from './components/EmployeeTable/AddRowForm';
import { NewEmployeeModal } from './components/NewEmployee/NewEmployeeModal';
import { useDebounce } from './hooks/useDebounce';
import { AutocompleteSearchBar } from './components/AutocompleteSearchBar'; 
//import { useEditableRows } from './hooks/useEditableRows';
import {
  addCareerRow,
  getEmployee,
  openEmployeePdf,
  searchEmployees,
  updateEmployeeRow,
  // --- MUST BE IMPORTED ---
  getEmployeeSuggestions,
  getDesignations,
  getDepartments,
} from './api/employeeApi';
import { buildRequiredErrors, cleanDDMMYYYY, isValidDDMMYYYY } from './utils/validation';

const requiredAddRowFields = ['Event', 'Event_date', 'Grade', 'Designation', 'Department', 'Unit'];

export default function App() {
  const [empno, setEmpno] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [columns, setColumns] = useState([]);
  //const { editableRows, toggleEditable } = useEditableRows(rows, setRows);
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [isDataLoaded, setIsDataLoaded] = useState(false);
  // This state now controls both the form and the button's visibility
  const [showAddRowForm, setShowAddRowForm] = useState(false);
  const [newRow, setNewRow] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [showNewEmployeeForm, setShowNewEmployeeForm] = useState(false);
  const debouncedEmpno = useDebounce(empno, 300);
  // --- RECTIFICATION 1: Manage editable state directly ---
  const [editableRows, setEditableRows] = useState({});
  const [editingRowsData, setEditingRowsData] = useState({});
  
  

  // --- RECTIFICATION 2: useEffect to fetch dropdown data on app start ---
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
        console.error('Failed to load initial dropdown data:', error);
        alert('Failed to load master data. Please check the backend connection and refresh.');
      }
    };
    loadDropdowns();
  }, []); // The empty array [] ensures this runs ONLY ONCE when the app loads.

  const showSuccessMessage = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // --- Data Fetching ---
  // In src/App.jsx
const fetchData = async (targetEmpno) => {
  const empnoToFetch = targetEmpno || empno;
  if (!empnoToFetch || empnoToFetch.length < 4) {
    // If the search is invalid, ensure everything is disabled.
    setIsDataLoaded(false);
    alert('Please type a valid employee number.');
    return;
  }

  setLoading(true);
  try {
    const data = await getEmployee(empnoToFetch);
    if (data?.rows?.length > 0) {
      setColumns(data.columns || []);
      setRows(data.rows);
      // --- THE KEY: Enable everything on successful search ---
      setIsDataLoaded(true);
    } else {
      setRows([]);
      setColumns([]);
      // Keep everything disabled if no employee is found.
      setIsDataLoaded(false);
      alert(`Employee with EMPNO "${empnoToFetch}" not found.`);
    }
  } catch (err) {
    setIsDataLoaded(false);
    alert('Fetch error: ' + err.message);
  } finally {
    setLoading(false);
  }
};

// Also, when the user types in the search box, reset the state.
const handleSearchChange = (value) => {
  setEmpno(value);
  setIsDataLoaded(false); // Disables controls as the user types a new query
};

const handleSelection = (selectedEmpno) => {
    // This function is called ONLY when a valid suggestion is selected.
    setEmpno(selectedEmpno); // Ensure the state is set to the selected value
    fetchData(selectedEmpno); // Immediately fetch data and enable the UI
  };


const performSearch = async (empnoToSearch) => {
    // This function will be called by all search triggers.
    if (!empnoToSearch || empnoToSearch.length < 4) {
      setIsDataLoaded(false);
      alert('Please provide a valid employee number.');
      return;
    }

    setLoading(true);
    try {
      const data = await getEmployee(empnoToSearch);
      if (data?.rows?.length > 0) {
        setColumns(data.columns || []);
        setRows(data.rows);
        setIsDataLoaded(true); // Enable UI on success
      } else {
        setRows([]);
        setColumns([]);
        setIsDataLoaded(false); // Keep UI disabled if not found
        alert(`Employee with EMPNO "${empnoToSearch}" not found.`);
      }
    } catch (err) {
      setIsDataLoaded(false);
      alert('Fetch error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };
  

  // useEffect(() => {
  //   const doLiveSearch = async () => {
  //       if (!debouncedEmpno) {
  //           setRows([]);
  //           setColumns([]);
  //           return;
  //       }
  //     try {
  //       const data = await searchEmployees(debouncedEmpno);
  //       if (data && Array.isArray(data.rows)) {
  //         setColumns(data.columns || []);
  //         setRows(data.rows);
  //         setShowAddRowForm(false);
  //       }
  //     } catch (err) {
  //       // Silent failure for live search
  //     }
  //   };
  //   doLiveSearch();
  // }, [debouncedEmpno]);


  const toggleEditable = (rowId) => {
    setEditableRows(prev => {
      const isCurrentlyEditing = !!prev[rowId];
      const newEditableState = { ...prev };

      if (isCurrentlyEditing) {
        // Exiting edit mode
        delete newEditableState[rowId];
        // Also remove the temporary data
        const newEditingData = { ...editingRowsData };
        delete newEditingData[rowId];
        setEditingRowsData(newEditingData);
      } else {
        // Entering edit mode
        newEditableState[rowId] = true;
        // Copy the original row to our temporary editing state
        const originalRow = rows.find(r => r.ROW_ID === rowId);
        setEditingRowsData(currentEdits => ({
            ...currentEdits,
            [rowId]: { ...originalRow }
        }));
      }
      return newEditableState;
    });
  };

  // --- RECTIFICATION 3: Handler to update the temporary edit state ---
  const handleCellChange = (rowId, key, value) => {
    setEditingRowsData(prev => ({
      ...prev,
      [rowId]: { ...prev[rowId], [key]: value }
    }));
  };

  // --- RECTIFICATION 4: Update handler now uses the temporary edit state ---
  const handleUpdateRow = async (rowId) => {
    const editedRow = editingRowsData[rowId];
    if (!editedRow) return;

    if (editedRow.Event_date && !isValidDDMMYYYY(editedRow.Event_date)) {
        alert('Event_date must be in DD-MM-YYYY format.');
        return;
    }
    
    try {
      const data = await updateEmployeeRow(editedRow);
      showSuccessMessage(data.message || 'Row updated successfully');
      fetchData(editedRow.EMPNO); // Refresh data from backend
      toggleEditable(rowId); // Exit edit mode on success
    } catch (err) {
      alert('Error updating: ' + err.message);
    }
  };

  const handleNewRowChange = (key, value) => {
    const updatedRow = { ...newRow, [key]: value };
    setNewRow(updatedRow);

    // --- Perform validation and update errors in real-time ---
    const errors = { ...validationErrors };
    const cleanedValue = (value || '').trim();

    if (!cleanedValue) {
      errors[key] = `${key} is required.`;
    } else if (key === 'Event_date' && !isValidDDMMYYYY(cleanedValue)) {
      errors[key] = 'Must be in DD-MM-YYYY format.';
    } else {
      delete errors[key];
    }
    setValidationErrors(errors);
  };
  // In src/App.jsx

const addNewRow = async () => {
    // Step 1: Run a final validation pass
    const finalErrors = buildRequiredErrors(requiredAddRowFields, newRow);
    const eventDate = newRow.Event_date || '';
    if (eventDate && !isValidDDMMYYYY(eventDate.trim())) {
        finalErrors.Event_date = 'Must be in DD-MM-YYYY format.';
    }

    // Specifically check that a selection was made from the dropdowns
    if (!newRow.Department) {
        finalErrors.Department = 'Department must be selected.';
    }
    if (!newRow.Designation) {
        finalErrors.Designation = 'Designation must be selected.';
    }

    if (Object.keys(finalErrors).length > 0) {
        setValidationErrors(finalErrors);
        alert('Please fix the errors before submitting.');
        return;
    }

    // Step 2: Create the payload with the correct keys
    try {
        // --- DEFINITIVE RECTIFICATION ---
        const apiPayload = {
            emp_no: rows[0]?.EMPNO,
            event: newRow.Event,
            event_date: cleanDDMMYYYY(newRow.Event_date),
            grade: newRow.Grade,
            unit: newRow.Unit,
            // Use the keys that are actually in the newRow state object
            department_name: newRow.Department,
            designation_name: newRow.Designation,
        };

        const data = await addCareerRow(apiPayload);
        showSuccessMessage(data.message || 'Row added successfully');
        
        // Reset form state on success
        setNewRow({});
        setShowAddRowForm(false);
        setValidationErrors({});
        fetchData();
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

      {/* --- REPLACE THE SEARCH BAR --- */}
      <AutocompleteSearchBar
        empno={empno}
        onEmpnoChange={handleSearchChange}
        onSearch={() => performSearch(empno)}// Pass the unified search function
        // --- DEFINITIVE FIX ---
        // Ensure that the onSearch prop is a function that calls fetchData without arguments.
        // This prevents the button's click event object from being passed.
        onSelection={handleSelection} // <-- NEW PROP
        //onSearch={() => fetchData()}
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
            editingRowsData={editingRowsData} // 
            designations={designations}
            departments={departments}
            isDataLoaded={isDataLoaded}
            onToggleEditable={toggleEditable}
            onCellChange={handleCellChange}
            onUpdateRow={handleUpdateRow}
            onShowAddRow={() => setShowAddRowForm(true)} // This will now hide the button
            isAddRowFormVisible={showAddRowForm} // Prop to control button visibility
          />


        {/* Conditionally render the "Add Row" button */}
          {!showAddRowForm && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button
                onClick={() => setShowAddRowForm(true)}
                disabled={!isDataLoaded}
                title={!isDataLoaded ? "Please search for an employee to enable actions" : "Add a new career event"}
                style={{
                  backgroundColor: '#6a1b9a',
                  color: 'white',
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: !isDataLoaded ? 'not-allowed' : 'pointer',
                  opacity: !isDataLoaded ? 0.6 : 1
                }}
              >
                Add Row
              </button>
            </div>
          )}

          {/* Conditionally render the AddRowForm */}
          {showAddRowForm && (
            <AddRowForm
              columns={columns}
              empno={rows.length > 0 ? rows[0].EMPNO : empno.toUpperCase()}
              newRow={newRow}
              onChangeField={handleNewRowChange}
              validationErrors={validationErrors}
              onAdd={addNewRow}
              onCancel={() => setShowAddRowForm(false)}
              isDataLoaded={isDataLoaded}
            />
          )}


          

          
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button
            onClick={downloadPDF}
            disabled={!isDataLoaded}
            title={!isDataLoaded ? "Please search for an employee to enable actions" : "Download Career History PDF"}
            style={{
              // Visual styles from your first snippet
              backgroundColor: '#2196F3',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              
              // Conditional styles for disabled state
              cursor: !isDataLoaded ? 'not-allowed' : 'pointer',
              opacity: !isDataLoaded ? 0.6 : 1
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
          // Pass the master data down to the modal
          departments={departments}
          designations={designations}
          onSuccess={(msg, newEmpno) => {
              showSuccessMessage(msg);
              if (newEmpno) {
                  // Automatically search for the newly created employee
                  setEmpno(newEmpno); 
                  fetchData(newEmpno);
              }
          }}
      />

      
    </div>
  );
}

  // useEffect(() => {
  //   const loadDropdowns = async () => {
  //     try {
  //       const [desigs, depts] = await Promise.all([
  //         getDesignations(),
  //         getDepartments(),
  //       ]);
  //       setDesignations(desigs);
  //       setDepartments(depts);
  //     } catch (error) {
  //       console.error('Failed to load initial dropdown data:', error);
  //     }
  //   };
  //   loadDropdowns();
  // }, []); // Runs once when the app starts


  // // --- Event Handlers ---
  // const handleCellChange = (index, key, value) => {
  //   const updated = [...rows];
  //   updated[index][key] = value;
  //   setRows(updated);
  // };

  // const handleUpdateRow = async (row) => {
  //   // ... (logic is correct)
  //   if (row.event_date) {
  //     const cleaned = cleanDDMMYYYY(row.event_date);
  //     if (cleaned && !isValidDDMMYYYY(cleaned)) {
  //       alert('event_date must be in DD-MM-YYYY format.');
  //       return;
  //     }
  //     row.event_date = cleaned;
  //   }
  //   try {
  //     const data = await updateEmployeeRow(row);
  //     showSuccessMessage(data.message || 'Row updated successfully');
  //     fetchData(row.EMPNO);
  //   } catch (err) {
  //     alert('Error updating: ' + err.message);
  //   }
  // };