// // src/api/employeeApi.js
// export const backendURL = 'http://localhost:5000';

// async function jsonOrThrow(res) {
//   const data = await res.json().catch(() => ({}));
//   if (!res.ok) throw new Error(data?.error || res.statusText || 'Request failed');
//   return data;
// }

// export async function searchEmployees(q) {
//   const res = await fetch(`${backendURL}/employee/search/${encodeURIComponent(q)}`);
//   return jsonOrThrow(res);
// }

// export async function getEmployee(empno) {
//   const res = await fetch(`${backendURL}/employee/${encodeURIComponent(empno)}`);
//   return jsonOrThrow(res);
// }

// export async function updateEmployeeRow(row) {
//   const rowId = row.ROW_ID;
//   const empnoUpper = row.EMPNO;
//   const res = await fetch(`${backendURL}/employee/${encodeURIComponent(rowId)}/${encodeURIComponent(empnoUpper)}`, {
//     method: 'PUT',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(row),
//   });
//   return jsonOrThrow(res);
// }

// export async function addCareerRow(row) {
//   const res = await fetch(`${backendURL}/employee`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(row),
//   });
//   return jsonOrThrow(res);
// }

// export async function addEmployeeFull(payload) {
//   const res = await fetch(`${backendURL}/employee/full`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(payload),
//   });
//   return jsonOrThrow(res);
// }

// export function openEmployeePdf(empno) {
//   if (!empno) throw new Error('EMPNO required');
//   window.open(`${backendURL}/employee/${encodeURIComponent(empno)}/pdf`, '_blank');
// }

// src/api/employeeApi.js

export const backendURL = 'http://localhost:5000';

async function jsonOrThrow(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || res.statusText || 'Request failed');
  return data;
}

export async function searchEmployees(q) {
  const res = await fetch(`${backendURL}/employee/search/${encodeURIComponent(q)}`);
  return jsonOrThrow(res);
}

export async function getEmployee(empno) {
  const res = await fetch(`${backendURL}/employee/${encodeURIComponent(empno)}`);
  return jsonOrThrow(res);
}

export async function updateEmployeeRow(row) {
  const rowId = row.ROW_ID;
  const empnoUpper = row.EMPNO;
  // Corrected the endpoint to match the backend route
  const res = await fetch(`${backendURL}/employee/${encodeURIComponent(empnoUpper)}/${encodeURIComponent(rowId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(row),
  });
  return jsonOrThrow(res);
}

export async function addCareerRow(row) {
  const res = await fetch(`${backendURL}/employee`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(row),
  });
  return jsonOrThrow(res);
}

export async function addEmployeeFull(payload) {
  const res = await fetch(`${backendURL}/employee/full`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return jsonOrThrow(res);
}

// --- NEW ---
// Function to fetch all designations
export async function getDesignations() {
  const res = await fetch(`${backendURL}/designations`);
  return jsonOrThrow(res);
}

// --- NEW ---
// Function to fetch all departments
export async function getDepartments() {
  const res = await fetch(`${backendURL}/departments`);
  return jsonOrThrow(res);
}

export function openEmployeePdf(empno) {
  if (!empno) throw new Error('EMPNO required');
  window.open(`${backendURL}/employee/${encodeURIComponent(empno)}/pdf`, '_blank');
}

export async function getEmployeeSuggestions(query) {
  if (!query || query.length < 2) {
    return []; // Return empty array if query is too short
  }
  const res = await fetch(`${backendURL}/api/employee_suggestions?q=${encodeURIComponent(query)}`);
  return jsonOrThrow(res);
}