'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './customerRegistry.module.css';

export default function CustomerManagementRegistry() {
  const [customers, setCustomers] = useState([]);
  const [filters, setFilters] = useState({ firstName: '', lastName: '', sortBy: 'LastName' });

  const fetchCustomers = async () => {
    const query = new URLSearchParams(filters).toString();
    const res = await fetch(`/api/customerRegistry?${query}`);
    const data = await res.json();
    if (Array.isArray(data)) setCustomers(data);
  };

  useEffect(() => { fetchCustomers(); }, [filters]);

  const handleDelete = async (type, num) => {
    if (!confirm("Are you sure? This cannot be undone.")) return;
    await fetch(`/api/customerRegistry?idType=${type}&idNumber=${num}`, { method: 'DELETE' });
    fetchCustomers();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Customer Registry</h1>
        <div className={styles.controls}>
          <input placeholder="First Name" onChange={(e) => setFilters({ ...filters, firstName: e.target.value })} />
          <input placeholder="Last Name" onChange={(e) => setFilters({ ...filters, lastName: e.target.value })} />
          <select onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}>
            <option value="LastName">Sort by Name</option>
            <option value="ID">Sort by ID</option>
            <option value="RegistrationDate">Sort by Date</option>
          </select>
          <Link href="/customerRegistry/editCustomer" className={styles.createBtn}>+ New Customer</Link>
        </div>
      </header>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>ID Information</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.IDNumber}>
              <td>{c.LastName}, {c.FirstName} {c.MiddleName}</td>
              <td><strong>{c.IDType}:</strong> {c.IDNumber}</td>
              <td>{c.City}, {c.Country}</td>
              <td className={styles.actions}>
                <Link href={`/customerRegistry/editCustomer?idType=${c.IDType}&idNumber=${c.IDNumber}`}>
                  <button className={styles.editBtn}>Edit</button>
                </Link>
                <button onClick={() => handleDelete(c.IDType, c.IDNumber)} className={styles.delBtn}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}