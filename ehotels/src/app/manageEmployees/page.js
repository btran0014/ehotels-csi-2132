'use client';
import { useState, useEffect, Suspense } from 'react';
import styles from './manageEmployees.module.css';

function EmployeesContent() {
    const [employees, setEmployees] = useState([]);
    const [editingEmp, setEditingEmp] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const fetchEmployees = async () => {
        const res = await fetch('/api/manageEmployees');
        setEmployees(await res.json());
    };

    useEffect(() => { fetchEmployees(); }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = Object.fromEntries(formData.entries());

        if (payload.HouseNumber) payload.HouseNumber = parseInt(payload.HouseNumber);

        const method = editingEmp ? 'PUT' : 'POST';
        const res = await fetch('/api/manageEmployees', {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            setEditingEmp(null);
            setShowForm(false);
            fetchEmployees();
        } else {
            const err = await res.json();
            alert(`Save failed: ${err.message || 'Check that all address fields are filled and ChainID is valid.'}`);
        }
    };

    const deleteEmp = async (emp) => {
        if (!confirm(`Remove ${emp.FirstName} ${emp.LastName} from records?`)) return;
        const params = new URLSearchParams({
            type: emp.IDType,
            num: emp.IDNumber,
            role: emp.EmployeeRole,
            hId: emp.HotelID,
            cId: emp.ChainID
        });
        await fetch(`/api/manageEmployees?${params.toString()}`, { method: 'DELETE' });
        fetchEmployees();
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Employee Records</h1>
                <button className={styles.addBtn} onClick={() => { setEditingEmp(null); setShowForm(true); }}>+ Add Staff</button>
            </div>

            {showForm && (
                <form onSubmit={handleSave} className={styles.formContainer}>
                    <h3>{editingEmp ? 'Update Employee' : 'New Hire Registration'}</h3>
                    <div className={styles.formGrid}>
                        <div className={styles.inputGroup}>
                            <label>ID Type</label>
                            <select name="IDType" defaultValue={editingEmp?.IDType} disabled={!!editingEmp}>
                                <option value="SIN">SIN</option>
                                <option value="SSN">SSN</option>
                                <option value="Driver's License">Driver's License</option>
                            </select>
                        </div>
                        <div className={styles.inputGroup}>
                            <label>ID Number</label>
                            <input name="IDNumber" defaultValue={editingEmp?.IDNumber} readOnly={!!editingEmp} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>First Name</label>
                            <input name="FirstName" defaultValue={editingEmp?.FirstName} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Middle Name (Optional)</label>
                            <input name="MiddleName" defaultValue={editingEmp?.MiddleName} />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Last Name</label>
                            <input name="LastName" defaultValue={editingEmp?.LastName} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Role</label>
                            <input name="EmployeeRole" defaultValue={editingEmp?.EmployeeRole} readOnly={!!editingEmp} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Hotel ID</label>
                            <input name="HotelID" defaultValue={editingEmp?.HotelID} readOnly={!!editingEmp} />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Chain ID</label>
                            <input name="ChainID" defaultValue={editingEmp?.ChainID} readOnly={!!editingEmp} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>House Number</label>
                            <input name="HouseNumber" type="number" defaultValue={editingEmp?.HouseNumber} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Street Name</label>
                            <input name="StreetName" defaultValue={editingEmp?.StreetName} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Postal Code</label>
                            <input name="PostalCode" defaultValue={editingEmp?.PostalCode} placeholder="K1A 0B1" required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>City</label>
                            <input name="City" defaultValue={editingEmp?.City} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Province</label>
                            <input name="Province" defaultValue={editingEmp?.Province} required />
                        </div>
                        <div className={styles.inputGroup}>
                            <label>Country</label>
                            <input name="Country" defaultValue={editingEmp?.Country} required />
                        </div>
                    </div>
                    {editingEmp && <input type="hidden" name="IDType" value={editingEmp.IDType} />}
                    <div className={styles.formActions}>
                        <button type="submit" className={styles.saveBtn}>Confirm Record</button>
                        <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </form>
            )}

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Location (Hotel/Chain)</th>
                        <th>ID Info</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={`${emp.IDNumber}-${emp.EmployeeRole}`}>
                            <td>{emp.LastName}, {emp.FirstName} {emp.MiddleName}</td>
                            <td><span className={styles.roleTag}>{emp.EmployeeRole}</span></td>
                            <td>{emp.HotelID || 'N/A'} / {emp.ChainID}</td>
                            <td>{emp.IDType}: {emp.IDNumber}</td>
                            <td className={styles.actions}>
                                <button className={styles.editBtn} onClick={() => { setEditingEmp(emp); setShowForm(true); }}>Edit</button>
                                <button className={styles.delBtn} onClick={() => deleteEmp(emp)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function ManageEmployees() {
    return <Suspense fallback={<div>Loading Staff...</div>}><EmployeesContent /></Suspense>;
}