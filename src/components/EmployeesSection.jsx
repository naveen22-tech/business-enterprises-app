/* eslint-disable react-hooks/purity */
import  { useState, useEffect } from 'react';
import { formatSalary, formatDistance, formatDate } from '../utils/formatters';
import { Edit2, Trash2, Copy, Check, X, UserPlus } from 'lucide-react';

export default function EmployeesSection({ hasMedia }) {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Suresh Kumar', salary: 45000, gender: 'Male', distance: 1850, updatedTime: new Date().toISOString() },
    { id: 2, name: 'Priya Sharma', salary: 62000, gender: 'Female', distance: 2150, updatedTime: new Date().toISOString() }
  ]);

  const [rowEditingId, setRowEditingId] = useState(null);
  const [inlineForm, setInlineForm] = useState({});
  const [rowErrors, setRowErrors] = useState({});

  // Background automated tracker engine (+80m step loop every 2 minutes)
  useEffect(() => {
    const automatedDistanceTicker = setInterval(() => {
      setEmployees((currentArray) =>
        currentArray.map((record) => ({
          ...record,
          distance: record.distance + 80,
          updatedTime: new Date().toISOString()
        }))
      );
    }, 6000);

    return () => clearInterval(automatedDistanceTicker);
  }, []);

  const checkRowIntegrity = (formData) => {
    let validatingErrors = {};
    const alphaTester = /^[A-Za-z\s]+$/;

    if (!formData.name || !formData.name.trim()) validatingErrors.name = "Required";
    else if (formData.name.trim().length < 3) validatingErrors.name = "Min 3 chars";
    else if (!alphaTester.test(formData.name)) validatingErrors.name = "Letters only";

    if (!formData.salary || isNaN(formData.salary) || Number(formData.salary) <= 0) {
      validatingErrors.salary = "Must be > 0";
    }
    if (!formData.gender) validatingErrors.gender = "Required";

    setRowErrors(validatingErrors);
    return Object.keys(validatingErrors).length === 0;
  };

  const handleAppendBlankRow = () => {
    const boilerplateTemplate = { id: Date.now(), name: '', salary: '', gender: '', distance: 0, updatedTime: new Date().toISOString() };
    setEmployees([boilerplateTemplate, ...employees]);
    setInlineForm(boilerplateTemplate);
    setRowEditingId(boilerplateTemplate.id);
  };

  const saveRowDataChanges = (id) => {
    if (checkRowIntegrity(inlineForm)) {
      setEmployees(employees.map(item => item.id === id ? { ...inlineForm, updatedTime: new Date().toISOString() } : item));
      setRowEditingId(null);
    }
  };

  const discardRowEdits = (id) => {
    const targetNode = employees.find(item => item.id === id);
    if (targetNode && !targetNode.name) {
      setEmployees(employees.filter(item => item.id !== id));
    }
    setRowEditingId(null);
    setRowErrors({});
  };

  const handleTargetDeletion = (id) => {
    if (window.confirm("Are you sure you want to delete this employee record?")) {
      setEmployees(employees.filter(item => item.id !== id));
    }
  };

  const handleDuplicateRow = (sourceRecord) => {
    if (window.confirm("Are you sure you want to copy this employee record?")) {
      const clonedStructure = {
        ...sourceRecord,
        id: Date.now(),
        name: `${sourceRecord.name} (Copy)`,
        updatedTime: new Date().toISOString()
      };
      setEmployees([...employees, clonedStructure]);
    }
  };

  return (
    <div>
      <div className="section-header-row">
        <h2 className="section-title">Employee Management Registry</h2>
        <button className="btn-add-employee" onClick={handleAppendBlankRow} disabled={rowEditingId !== null}>
          <UserPlus size={16} />
          <span>Add Employee</span>
        </button>
      </div>

      <div className={hasMedia ? "table-scroll-wrapper transparent-active" : "table-scroll-wrapper"}>
        <table className="mbe-data-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Base Salary</th>
              <th>Gender Orientation</th>
              <th>Distance Clocked</th>
              <th>Last Structural Audit</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => {
              const activeRowInEditMode = rowEditingId === emp.id;
              const liveSalaryMetric = Number(activeRowInEditMode ? inlineForm.salary : emp.salary);
              const liveDistanceMetric = Number(activeRowInEditMode ? inlineForm.distance : emp.distance);
              
              // Conditional evaluation for the entire table row background change
              const isOverDistanceLimit = liveDistanceMetric > 2000;

              return (
                <tr 
                  key={emp.id} 
                  className={isOverDistanceLimit ? "row-alert-active" : ""}
                >
                  {/* Name Cell */}
                  <td>
                    {activeRowInEditMode ? (
                      <>
                        <input type="text" value={inlineForm.name} onChange={e => setInlineForm({...inlineForm, name: e.target.value})} className="table-inline-input" />
                        {rowErrors.name && <p className="error-text">{rowErrors.name}</p>}
                      </>
                    ) : (
                      <span>{emp.name || '—'}</span>
                    )}
                  </td>

                  {/* Salary Cell */}
                  <td>
                    {activeRowInEditMode ? (
                      <>
                        <input type="number" value={inlineForm.salary} onChange={e => setInlineForm({...inlineForm, salary: e.target.value})} className="table-inline-input" />
                        {rowErrors.salary && <p className="error-text">{rowErrors.salary}</p>}
                      </>
                    ) : (
                      <span className={liveSalaryMetric > 50000 ? "salary-high" : "salary-standard"}>
                        {formatSalary(emp.salary)}
                      </span>
                    )}
                  </td>

                  {/* Gender Cell */}
                  <td>
                    {activeRowInEditMode ? (
                      <>
                        <select value={inlineForm.gender} onChange={e => setInlineForm({...inlineForm, gender: e.target.value})} className="table-inline-input">
                          <option value="">Select Option</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                        {rowErrors.gender && <p className="error-text">{rowErrors.gender}</p>}
                      </>
                    ) : (
                      <span>{emp.gender || '—'}</span>
                    )}
                  </td>

                  {/* Distance Tracking Cell with Blinking Typography Modifier */}
                  <td>
                    <span className={isOverDistanceLimit ? "distance-badge text-alert-blink" : "distance-badge"}>
                      {formatDistance(liveDistanceMetric)}
                    </span>
                  </td>

                  {/* Updated Time Cell */}
                  <td style={{ fontSize: '0.6875rem', color: isOverDistanceLimit ? '#fca5a5' : '#94a3b8' }}>
                    {formatDate(emp.updatedTime)}
                  </td>

                  {/* Operational Action Matrices */}
                  <td>
                    <div className="action-cluster">
                      {activeRowInEditMode ? (
                        <>
                          <button className="action-btn save" onClick={() => saveRowDataChanges(emp.id)} title="Commit Row Changes"><Check size={16} /></button>
                          <button className="action-btn cancel" onClick={() => discardRowEdits(emp.id)} title="Discard"><X size={16} /></button>
                        </>
                      ) : (
                        <>
                          <button className="action-btn edit" style={{ color: isOverDistanceLimit ? '#ffffff' : '' }} disabled={rowEditingId !== null} onClick={() => { setInlineForm(emp); setRowEditingId(emp.id); }} title="Modify Inline"><Edit2 size={14} /></button>
                          <button className="action-btn copy" style={{ color: isOverDistanceLimit ? '#ffffff' : '' }} disabled={rowEditingId !== null} onClick={() => handleDuplicateRow(emp)} title="Clone Node"><Copy size={14} /></button>
                          <button className="action-btn delete" style={{ color: isOverDistanceLimit ? '#ffffff' : '' }} disabled={rowEditingId !== null} onClick={() => handleTargetDeletion(emp.id)} title="Purge Record"><Trash2 size={14} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}