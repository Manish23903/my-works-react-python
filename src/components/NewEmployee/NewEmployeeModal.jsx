// src/components/NewEmployee/NewEmployeeModal.jsx
import React, { useState } from 'react';
import { addEmployeeFull } from '../../api/employeeApi';
import { buildRequiredErrors, cleanDDMMYYYY, isValidDDMMYYYY } from '../../utils/validation';

export function NewEmployeeModal({ open, onClose, onSuccess }) {
  const [profileData, setProfileData] = useState({});
  const [newCareerRow, setNewCareerRow] = useState({});
  const [formErrors, setFormErrors] = useState({});

  if (!open) return null;

  const inputStyle = {
    padding: '8px',
    fontSize: '14px',
    width: '100%',
    boxSizing: 'border-box',
  };

  const requiredProfileFields = [
    'EMPNO', 'Name', 'Department', 'Department_ID', 'Date_of_Join',
    'Designation', 'Designation_ID', 'Email_ID', 'Current_Position',
  ];
  const requiredCareerFields = ['Event', 'event_date', 'Grade', 'Designation', 'Department', 'Unit'];

  const handleSubmit = async () => {
    // Inline validation
    const profileErrors = buildRequiredErrors(requiredProfileFields, profileData, ['Date_of_Join']);
    const careerClean = { ...newCareerRow, event_date: cleanDDMMYYYY(newCareerRow.event_date) };
    if (careerClean.event_date && !isValidDDMMYYYY(careerClean.event_date)) {
      profileErrors['event_date'] = 'Must be in DD-MM-YYYY format.';
    }
    const careerErrors = buildRequiredErrors(requiredCareerFields, { ...careerClean }, ['event_date']);
    const newErrors = { ...profileErrors, ...careerErrors };
    if (Object.keys(newErrors).length > 0) {
      setFormErrors(newErrors);
      return;
    }

    // Server payload (snake_case consistent with backend)
    const transformed = {
      empno: profileData.EMPNO,
      name: profileData.Name,
      department: profileData.Department,
      department_id: profileData.Department_ID,
      date_of_join: profileData.Date_of_Join,
      designation: profileData.Designation,
      designation_id: profileData.Designation_ID,
      email_id: profileData.Email_ID,
      current_position: profileData.Current_Position,
      event: newCareerRow.Event,
      event_date: careerClean.event_date,
      grade: newCareerRow.Grade,
      unit: newCareerRow.Unit,
    };

    try {
      const data = await addEmployeeFull(transformed);
      onSuccess?.(data.message || 'New employee added');
      // Reset local state
      setProfileData({});
      setNewCareerRow({});
      setFormErrors({});
      onClose?.();
    } catch (err) {
      alert(err.message || 'Failed to add employee');
    }
  };

  const Field = ({ obj, setObj, def }) => {
    const { key, label, isDate, placeholder } = def;
    const value = obj[key] || '';
    return (
      <div style={{ marginBottom: '1rem' }}>
        <label>{label}:</label><br />
        <input
          type="text"
          placeholder={placeholder || (isDate ? 'DD-MM-YYYY' : '')}
          value={value}
          onChange={(e) => {
            const v = e.target.value;
            setObj(prev => ({ ...prev, [key]: v }));
            let err = '';
            if (!v.trim()) err = `${label} is required.`;
            else if (isDate) {
              if (!isValidDDMMYYYY(v.trim())) err = 'Must be in DD-MM-YYYY format.';
            }
            setFormErrors(prev => ({ ...prev, [key]: err }));
          }}
          style={inputStyle}
        />
        {formErrors[key] && <div style={{ color: 'red', fontSize: '0.9rem' }}>{formErrors[key]}</div>}
      </div>
    );
  };

  return (
    <div style={{
      position: 'relative',
      padding: '2rem',
      maxWidth: '600px',
      margin: '2rem auto',
      border: '1px solid #ccc',
      borderRadius: '8px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      background: '#fff',
      zIndex: 100,
    }}>
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: '10px', right: '10px',
          background: 'transparent', border: 'none', fontSize: '24px',
          fontWeight: 'bold', color: 'red', cursor: 'pointer',
        }}
        aria-label="Close"
      >
        &times;
      </button>

      <h2 style={{ textAlign: 'center' }}>Add New Employee</h2>

      <h3>PROFESSIONAL DETAILS</h3>
      {[
        { key: 'EMPNO', label: 'EMPNO' },
        { key: 'Name', label: 'Name' },
        { key: 'Department', label: 'Department' },
        { key: 'Department_ID', label: 'Department Id' },
        { key: 'Date_of_Join', label: 'Date Of Join', isDate: true },
        { key: 'Designation', label: 'Designation' },
        { key: 'Designation_ID', label: 'Designation Id' },
        { key: 'Email_ID', label: 'Email Id' },
        { key: 'Current_Position', label: 'Current Position' },
      ].map((def) => (
        <Field key={def.key} obj={profileData} setObj={setProfileData} def={def} />
      ))}

      <h3>CAREER DETAILS</h3>
      {['Event', 'event_date', 'Grade', 'Designation', 'Department', 'Unit'].map((field) => (
        <div key={field} style={{ marginBottom: '1rem' }}>
          <label>{field}:</label><br />
          <input
            type="text"
            placeholder={field === 'event_date' ? 'DD-MM-YYYY' : ''}
            value={newCareerRow[field] || ''}
            onChange={(e) => {
              const v = e.target.value;
              setNewCareerRow(prev => ({ ...prev, [field]: v }));
              let err = '';
              if (!v.trim()) err = `${field} is required.`;
              else if (field === 'event_date') {
                if (!isValidDDMMYYYY(v.trim())) err = 'Must be in DD-MM-YYYY format.';
              }
              setFormErrors(prev => ({ ...prev, [field]: err }));
            }}
            style={inputStyle}
          />
          {formErrors[field] && <div style={{ color: 'red', fontSize: '0.9rem' }}>{formErrors[field]}</div>}
        </div>
      ))}

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <button onClick={handleSubmit} style={{ backgroundColor: '#4caf50', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Submit
        </button>
        <button onClick={onClose} style={{ backgroundColor: '#f44336', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Back
        </button>
      </div>
    </div>
  );
}
