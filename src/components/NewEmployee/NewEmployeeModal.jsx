// // src/components/NewEmployee/NewEmployeeModal.jsx
// import React, { useState } from 'react';
// import { addEmployeeFull } from '../../api/employeeApi';
// import { buildRequiredErrors, cleanDDMMYYYY, isValidDDMMYYYY } from '../../utils/validation';

// export function NewEmployeeModal({ open, onClose, onSuccess }) {
//   const [profileData, setProfileData] = useState({});
//   const [newCareerRow, setNewCareerRow] = useState({});
//   const [formErrors, setFormErrors] = useState({});

//   if (!open) return null;

//   const inputStyle = {
//     padding: '8px',
//     fontSize: '14px',
//     width: '100%',
//     boxSizing: 'border-box',
//   };

//   const requiredProfileFields = [
//     'EMPNO', 'Name', 'Department', 'Department_ID', 'Date_of_Join',
//     'Designation', 'Designation_ID', 'Email_ID', 'Current_Position',
//   ];
//   const requiredCareerFields = ['Event', 'event_date', 'Grade', 'Designation', 'Department', 'Unit'];

//   const handleSubmit = async () => {
//     // Inline validation
//     const profileErrors = buildRequiredErrors(requiredProfileFields, profileData, ['Date_of_Join']);
//     const careerClean = { ...newCareerRow, event_date: cleanDDMMYYYY(newCareerRow.event_date) };
//     if (careerClean.event_date && !isValidDDMMYYYY(careerClean.event_date)) {
//       profileErrors['event_date'] = 'Must be in DD-MM-YYYY format.';
//     }
//     const careerErrors = buildRequiredErrors(requiredCareerFields, { ...careerClean }, ['event_date']);
//     const newErrors = { ...profileErrors, ...careerErrors };
//     if (Object.keys(newErrors).length > 0) {
//       setFormErrors(newErrors);
//       return;
//     }

//     // Server payload (snake_case consistent with backend)
//     const transformed = {
//       empno: profileData.EMPNO,
//       name: profileData.Name,
//       department: profileData.Department,
//       department_id: profileData.Department_ID,
//       date_of_join: profileData.Date_of_Join,
//       designation: profileData.Designation,
//       designation_id: profileData.Designation_ID,
//       email_id: profileData.Email_ID,
//       current_position: profileData.Current_Position,
//       event: newCareerRow.Event,
//       event_date: careerClean.event_date,
//       grade: newCareerRow.Grade,
//       unit: newCareerRow.Unit,
//     };

//     try {
//       const data = await addEmployeeFull(transformed);
//       onSuccess?.(data.message || 'New employee added');
//       // Reset local state
//       setProfileData({});
//       setNewCareerRow({});
//       setFormErrors({});
//       onClose?.();
//     } catch (err) {
//       alert(err.message || 'Failed to add employee');
//     }
//   };

//   const Field = ({ obj, setObj, def }) => {
//     const { key, label, isDate, placeholder } = def;
//     const value = obj[key] || '';
//     return (
//       <div style={{ marginBottom: '1rem' }}>
//         <label>{label}:</label><br />
//         <input
//           type="text"
//           placeholder={placeholder || (isDate ? 'DD-MM-YYYY' : '')}
//           value={value}
//           onChange={(e) => {
//             const v = e.target.value;
//             setObj(prev => ({ ...prev, [key]: v }));
//             let err = '';
//             if (!v.trim()) err = `${label} is required.`;
//             else if (isDate) {
//               if (!isValidDDMMYYYY(v.trim())) err = 'Must be in DD-MM-YYYY format.';
//             }
//             setFormErrors(prev => ({ ...prev, [key]: err }));
//           }}
//           style={inputStyle}
//         />
//         {formErrors[key] && <div style={{ color: 'red', fontSize: '0.9rem' }}>{formErrors[key]}</div>}
//       </div>
//     );
//   };

//   return (
//     <div style={{
//       position: 'relative',
//       padding: '2rem',
//       maxWidth: '600px',
//       margin: '2rem auto',
//       border: '1px solid #ccc',
//       borderRadius: '8px',
//       boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
//       background: '#fff',
//       zIndex: 100,
//     }}>
//       <button
//         onClick={onClose}
//         style={{
//           position: 'absolute', top: '10px', right: '10px',
//           background: 'transparent', border: 'none', fontSize: '24px',
//           fontWeight: 'bold', color: 'red', cursor: 'pointer',
//         }}
//         aria-label="Close"
//       >
//         &times;
//       </button>

//       <h2 style={{ textAlign: 'center' }}>Add New Employee</h2>

//       <h3>PROFESSIONAL DETAILS</h3>
//       {[
//         { key: 'EMPNO', label: 'EMPNO' },
//         { key: 'Name', label: 'Name' },
//         { key: 'Department', label: 'Department' },
//         { key: 'Department_ID', label: 'Department Id' },
//         { key: 'Date_of_Join', label: 'Date Of Join', isDate: true },
//         { key: 'Designation', label: 'Designation' },
//         { key: 'Designation_ID', label: 'Designation Id' },
//         { key: 'Email_ID', label: 'Email Id' },
//         { key: 'Current_Position', label: 'Current Position' },
//       ].map((def) => (
//         <Field key={def.key} obj={profileData} setObj={setProfileData} def={def} />
//       ))}

//       <h3>CAREER DETAILS</h3>
//       {['Event', 'event_date', 'Grade', 'Designation', 'Department', 'Unit'].map((field) => (
//         <div key={field} style={{ marginBottom: '1rem' }}>
//           <label>{field}:</label><br />
//           <input
//             type="text"
//             placeholder={field === 'event_date' ? 'DD-MM-YYYY' : ''}
//             value={newCareerRow[field] || ''}
//             onChange={(e) => {
//               const v = e.target.value;
//               setNewCareerRow(prev => ({ ...prev, [field]: v }));
//               let err = '';
//               if (!v.trim()) err = `${field} is required.`;
//               else if (field === 'event_date') {
//                 if (!isValidDDMMYYYY(v.trim())) err = 'Must be in DD-MM-YYYY format.';
//               }
//               setFormErrors(prev => ({ ...prev, [field]: err }));
//             }}
//             style={inputStyle}
//           />
//           {formErrors[field] && <div style={{ color: 'red', fontSize: '0.9rem' }}>{formErrors[field]}</div>}
//         </div>
//       ))}

//       <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
//         <button onClick={handleSubmit} style={{ backgroundColor: '#4caf50', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
//           Submit
//         </button>
//         <button onClick={onClose} style={{ backgroundColor: '#f44336', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
//           Back
//         </button>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';
import { addEmployeeFull } from '../../api/employeeApi';
import { isValidDDMMYYYY } from '../../utils/validation'; // Assuming this utility function exists

// --- STYLES (can be moved to a separate CSS file) ---
const styles = {
    modalOverlay: {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', zIndex: 1000,
    },
    modalContent: {
        background: '#fff', padding: '2rem', borderRadius: '8px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)', width: '90%',
        maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto',
        position: 'relative',
    },
    closeButton: {
        position: 'absolute', top: '10px', right: '15px',
        background: 'transparent', border: 'none', fontSize: '24px',
        fontWeight: 'bold', color: '#aaa', cursor: 'pointer',
    },
    input: {
        padding: '10px', fontSize: '14px', width: '100%',
        boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc',
    },
    errorText: {
        color: 'red', fontSize: '0.85rem', marginTop: '4px',
    },
    fieldGroup: { marginBottom: '1.2rem' },
    h3: {
        borderBottom: '2px solid #eee', paddingBottom: '0.5rem',
        marginBottom: '1.5rem', color: '#333',
    },
    buttonContainer: {
        marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem',
    },
    submitButton: {
        backgroundColor: '#4caf50', color: '#fff', padding: '12px 24px',
        border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: '16px',
    },
    backButton: {
        backgroundColor: '#f44336', color: '#fff', padding: '12px 24px',
        border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: '16px',
    },
};

// --- List of required fields for validation ---
const requiredFields = [
    'emp_no', 'name', 'email_id', 'date_of_birth', 'date_of_join',
    'department_id', 'designation_id', 'current_position',
    'grade', 'unit'
];

export function NewEmployeeModal({ open, onClose, onSuccess, departments, designations }) {
    const [formData, setFormData] = useState({});
    const [formErrors, setFormErrors] = useState({});

    // Reset form when modal is closed
    useEffect(() => {
        if (!open) {
            setFormData({});
            setFormErrors({});
        }
    }, [open]);

    if (!open) return null;
    
    // --- RECTIFICATION: Centralized validation function ---
    const validateField = (key, value) => {
        let error = '';
        const trimmedValue = value?.trim() ?? '';

        if (requiredFields.includes(key) && !trimmedValue) {
            error = 'This field is required.';
        } else if ((key === 'date_of_birth' || key === 'date_of_join') && !isValidDDMMYYYY(trimmedValue)) {
            error = 'Must be in DD-MM-YYYY format.';
        } else if (key === 'email_id' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
            error = 'Please enter a valid email address.';
        }
        
        setFormErrors(prev => ({ ...prev, [key]: error }));
        return error;
    };

    const handleChange = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
        // Clear error on change, validation happens on blur
        if (formErrors[key]) {
            setFormErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[key];
                return newErrors;
            });
        }
    };
    
    const handleBlur = (key, value) => {
        validateField(key, value);
    };

    const handleSubmit = async () => {
        // --- RECTIFICATION: Comprehensive final validation pass ---
        let finalErrors = {};
        let isValid = true;

        for (const key of requiredFields) {
            const error = validateField(key, formData[key]);
            if (error) {
                finalErrors[key] = error;
                isValid = false;
            }
        }
        
        // Also validate non-required but format-specific fields
        if (formData.date_of_birth && !isValidDDMMYYYY(formData.date_of_birth)) {
             finalErrors.date_of_birth = 'Must be in DD-MM-YYYY format.';
             isValid = false;
        }
         if (formData.date_of_join && !isValidDDMMYYYY(formData.date_of_join)) {
             finalErrors.date_of_join = 'Must be in DD-MM-YYYY format.';
             isValid = false;
        }


        if (!isValid) {
            setFormErrors(finalErrors);
            alert('Please fix the errors before submitting.');
            return;
        }

        try {
            const data = await addEmployeeFull(formData);
            onSuccess?.(data.message || 'New employee added successfully.', formData.emp_no);
            onClose();
        } catch (err) {
            alert(err.message || 'Failed to add employee. Check for duplicate EMPNO.');
        }
    };
    
    return (
        <div style={styles.modalOverlay}>
            <div style={styles.modalContent}>
                <button onClick={onClose} style={styles.closeButton} aria-label="Close">&times;</button>
                <h2 style={{ textAlign: 'center' }}>Add New Employee</h2>

                <h3 style={styles.h3}>PROFESSIONAL PROFILE</h3>
                <FieldGroup>
                    <Field name="emp_no" label="Employee No" value={formData.emp_no} onChange={handleChange} onBlur={handleBlur} error={formErrors.emp_no} />
                    <Field name="name" label="Full Name" value={formData.name} onChange={handleChange} onBlur={handleBlur} error={formErrors.name} />
                </FieldGroup>
                <FieldGroup>
                    <Field name="email_id" label="Email ID" type="email" value={formData.email_id} onChange={handleChange} onBlur={handleBlur} error={formErrors.email_id} />
                    <Field name="current_position" label="Current Position" value={formData.current_position} onChange={handleChange} onBlur={handleBlur} error={formErrors.current_position} />
                </FieldGroup>
                <FieldGroup>
                    <Field name="date_of_birth" label="Date of Birth (DD-MM-YYYY)" value={formData.date_of_birth} onChange={handleChange} onBlur={handleBlur} error={formErrors.date_of_birth} />
                    <Field name="date_of_join" label="Date of Join (DD-MM-YYYY)" value={formData.date_of_join} onChange={handleChange} onBlur={handleBlur} error={formErrors.date_of_join} />
                </FieldGroup>
                
                <h3 style={styles.h3}>INITIAL CAREER DETAILS</h3>
                <FieldGroup>
                    <SelectField name="designation_id" label="Designation" value={formData.designation_id} onChange={handleChange} onBlur={handleBlur} error={formErrors.designation_id} options={designations} />
                    <SelectField name="department_id" label="Department" value={formData.department_id} onChange={handleChange} onBlur={handleBlur} error={formErrors.department_id} options={departments} />
                </FieldGroup>
                <FieldGroup>
                    <Field name="grade" label="Grade" value={formData.grade} onChange={handleChange} onBlur={handleBlur} error={formErrors.grade} />
                    <Field name="unit" label="Unit" value={formData.unit} onChange={handleChange} onBlur={handleBlur} error={formErrors.unit} />
                </FieldGroup>

                <div style={styles.buttonContainer}>
                    <button onClick={handleSubmit} style={styles.submitButton}>Submit</button>
                    <button onClick={onClose} style={styles.backButton}>Back</button>
                </div>
            </div>
        </div>
    );
}

// --- Helper Components for Fields ---
const FieldGroup = ({ children }) => <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>{children}</div>;

const Field = ({ name, label, type = 'text', value, onChange, onBlur, error }) => (
    <div>
        <label>{label}:</label>
        <input
            type={type}
            value={value || ''}
            onChange={(e) => onChange(name, e.target.value)}
            onBlur={(e) => onBlur(name, e.target.value)} // Added onBlur
            style={styles.input}
        />
        {error && <div style={styles.errorText}>{error}</div>}
    </div>
);

const SelectField = ({ name, label, value, onChange, onBlur, error, options = [] }) => (
    <div>
        <label>{label}:</label>
        <select
            value={value || ''}
            onChange={(e) => onChange(name, e.target.value)}
            onBlur={(e) => onBlur(name, e.target.value)} // Added onBlur
            style={styles.input}
        >
            <option value="" disabled>-- Select {label} --</option>
            {options.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
            ))}
        </select>
        {error && <div style={styles.errorText}>{error}</div>}
    </div>
);
