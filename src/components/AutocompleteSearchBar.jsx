// //src/components/AutocompleteSearchBar.jsx

// import React, { useState, useEffect } from 'react';
// import { getEmployeeSuggestions } from '../api/employeeApi';
// import { useDebounce } from '../hooks/useDebounce';

// // This component replaces your old SearchBar
// export function AutocompleteSearchBar({ empno, onEmpnoChange, onSearch, loading, onAddNewEmployee }) {
//   const [suggestions, setSuggestions] = useState([]);
//   const debouncedQuery = useDebounce(empno, 300); // Debounce to avoid API calls on every keystroke

//   useEffect(() => {
//     const fetchSuggestions = async () => {
//       if (debouncedQuery) {
//         try {
//           const data = await getEmployeeSuggestions(debouncedQuery);
//           setSuggestions(data);
//         } catch (error) {
//           console.error("Failed to fetch suggestions:", error);
//           setSuggestions([]); // Clear suggestions on error
//         }
//       } else {
//         setSuggestions([]); // Clear suggestions if input is empty
//       }
//     };
//     fetchSuggestions();
//   }, [debouncedQuery]);

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       onSearch();
//     }
//   };

//   const inputId = "empno-search-input";

//   return (
//     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
//       <input
//         id={inputId}
//         type="text"
//         list="empno-suggestions"
//         value={empno}
//         onChange={(e) => onEmpnoChange(e.target.value)}
//         onKeyDown={handleKeyDown}
//         placeholder="Type Employee No..."
//         style={{ padding: '10px', fontSize: '16px', width: '300px' }}
//         autoComplete="off" // Important for custom datalist behavior
//       />
//       {/* The datalist provides native browser autocomplete suggestions */}
//       <datalist id="empno-suggestions">
//         {suggestions.map((s) => (
//           <option key={s} value={s} />
//         ))}
//       </datalist>

//       <button onClick={onSearch} disabled={loading} style={{ padding: '10px 20px', fontSize: '16px' }}>
//         {loading ? 'Searching...' : 'Search'}
//       </button>
//       <button onClick={onAddNewEmployee} style={{ padding: '10px 20px', fontSize: '16px', backgroundColor: '#f39c12', color: 'white' }}>
//         Add New Employee
//       </button>
//     </div>
//   );
// }

// src/components/AutocompleteSearchBar.jsx

import React, { useState, useEffect } from 'react';
import { getEmployeeSuggestions } from '../api/employeeApi';
import { useDebounce } from '../hooks/useDebounce';

// --- Centralized Styles Object (Correct as is) ---
const styles = {
  // ... (all your style definitions are correct)
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.5rem',
    marginBottom: '2rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  input: {
    padding: '12px 16px',
    fontSize: '16px',
    width: '320px',
    border: '2px solid #ced4da',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  },
  inputFocus: {
    borderColor: '#495057',
    boxShadow: '0 0 0 3px rgba(134, 142, 150, 0.2)',
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#343a40',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, transform 0.1s ease',
  },
  buttonHover: {
    backgroundColor: '#212529',
    transform: 'translateY(-1px)',
  },
  addButton: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#f0ad4e',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, transform 0.1s ease',
  },
  addButtonHover: {
    backgroundColor: '#ec971f',
    transform: 'translateY(-1px)',
  },
  disabledButton: {
    opacity: 0.6,
    cursor: 'not-allowed',
  }
};

export function AutocompleteSearchBar({ empno, onEmpnoChange, onSearch, onSelection,loading, onAddNewEmployee }) {
  const [suggestions, setSuggestions] = useState([]);
  const debouncedQuery = useDebounce(empno, 300);
  const [isInputFocused, setInputFocused] = useState(false);
  const [isSearchHovered, setSearchHovered] = useState(false);
  const [isAddHovered, setAddHovered] = useState(false);
  
  // --- DEFINITIVE FIX: Restore the suggestion fetching logic ---
  useEffect(() => {
    const fetchSuggestions = async () => {
      // Don't search if the query is too short
      if (debouncedQuery && debouncedQuery.length >= 2) {
        try {
          const data = await getEmployeeSuggestions(debouncedQuery);
          setSuggestions(data);
        } catch (error) {
          console.error("Failed to fetch suggestions:", error);
          setSuggestions([]); // Clear suggestions on error
        }
      } else {
        setSuggestions([]); // Clear suggestions if input is empty or too short
      }
    };

    fetchSuggestions();
  }, [debouncedQuery]); // This effect runs whenever the debounced query changes

  // --- RECTIFICATION ---
    // The handleSuggestionClick function was removed as it was unused and incorrect.
    // The selection logic is correctly handled by onSelection via handleInputChange.

    const handleInputChange = (e) => {
        const newValue = e.target.value;
        onEmpnoChange(newValue);

        // This correctly triggers an immediate search when a user selects a suggestion
        // from the datalist, which populates the input field.
        if (suggestions.includes(newValue)) {
            onSelection(newValue);
        }
    };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch();
  };

  const inputId = "empno-search-input";

  return (
    <div style={styles.container}>
      <input
        id={inputId}
        type="text"
        list="empno-suggestions"
        value={empno}
        // onChange={(e) => onEmpnoChange(e.target.value)}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Type Employee No..."
        style={{ ...styles.input, ...(isInputFocused && styles.inputFocus) }}
        onFocus={() => setInputFocused(true)}
        onBlur={() => setInputFocused(false)}
        autoComplete="off"
      />
      <datalist id="empno-suggestions">
        {suggestions.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>

      <button 
        onClick={onSearch} 
        disabled={loading}
        style={{
          ...styles.button,
          ...(isSearchHovered && !loading && styles.buttonHover),
          ...(loading && styles.disabledButton)
        }}
        onMouseEnter={() => setSearchHovered(true)}
        onMouseLeave={() => setSearchHovered(false)}
      >
        {loading ? 'Searching...' : 'Search'}
      </button>

      <button 
        onClick={onAddNewEmployee}
        style={{ ...styles.addButton, ...(isAddHovered && styles.addButtonHover) }}
        onMouseEnter={() => setAddHovered(true)}
        onMouseLeave={() => setAddHovered(false)}
      >
        Add New Employee
      </button>
    </div>
  );
}
