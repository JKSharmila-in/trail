import { useState } from 'react';

const STORAGE_KEY = 'userDetailsCsvRows';
const OUTPUT_FILENAME = 'output.csv';
const FORM_HEADERS = ['Full Name', 'Age', 'Phone Number'];

function escapeCsvValue(value) {
  const stringValue = String(value).replace(/"/g, '""');
  return `"${stringValue}"`;
}

function getStoredRows() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

function saveRowToStorage(row) {
  const rows = getStoredRows();
  rows.push(row);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  return rows;
}

function buildCsv(headers, rows) {
  const headerLine = headers.map(escapeCsvValue).join(',');
  const body = rows.map((row) => row.map(escapeCsvValue).join(',')).join('\n');
  return `${headerLine}\n${body}\n`;
}

function downloadCsvFile(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function Form() {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!fullName.trim() || !age.trim() || !phone.trim()) {
      setMessage('Please complete every field before saving.');
      return;
    }

    const row = [fullName.trim(), age.trim(), phone.trim()];
    const rows = saveRowToStorage(row);
    const csv = buildCsv(FORM_HEADERS, rows);

    downloadCsvFile(OUTPUT_FILENAME, csv);
    setFullName('');
    setAge('');
    setPhone('');
    setMessage('Saved and downloaded output.csv successfully.');
  };

  return (
    <div className="panel">
      <div className="space-y-6">
        <div className="space-y-4">
          <p className="code-chip">Form page</p>
          <h1 className="section-title">Export data to a local CSV file.</h1>
          <p className="section-copy">
            This page saves row data in browser storage and generates a downloadable <code className="code-chip">output.csv</code> file each time the form is submitted.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="form-field">
              <span>Full Name</span>
              <input
                className="form-input"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Jane Doe"
                required
              />
            </label>

            <label className="form-field">
              <span>Age</span>
              <input
                className="form-input"
                type="number"
                min="0"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                placeholder="28"
                required
              />
            </label>
          </div>

          <label className="form-field">
            <span>Phone Number</span>
            <input
              className="form-input"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="(123) 456-7890"
              required
            />
          </label>

          <div className="form-grid">
            <p className="section-copy">
              Every save appends a new row to the local storage list, then downloads a full CSV file with headers.
            </p>
            <button className="form-button" type="submit">Save</button>
          </div>

          {message && <p className="form-message">{message}</p>}
        </form>
      </div>
    </div>
  );
}
