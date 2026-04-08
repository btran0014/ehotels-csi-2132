'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from '../customerRegistry.module.css';

function CustomerForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const idTypeParam = searchParams.get('idType');
  const idNumberParam = searchParams.get('idNumber');
  const isEdit = !!idTypeParam;

  const [formData, setFormData] = useState({
    IDType: 'SIN', IDNumber: '', FirstName: '', MiddleName: '', LastName: '',
    HouseNumber: '', StreetName: '', ApartmentNumber: '', PostalCode: '',
    City: '', Province: '', Country: ''
  });

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/customerRegistry?firstName=&lastName=&sortBy=LastName`)
        .then(res => res.json())
        .then(data => {
          const user = data.find(u => u.IDType === idTypeParam && u.IDNumber === idNumberParam);
          if (user) setFormData(user);
        });
    }
  }, [isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch('/api/customerRegistry', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) router.push('/customerRegistry');
  };

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>{isEdit ? 'Update Customer' : 'Register New Customer'}</h2>

        <div className={styles.formGrid}>
          <div className={styles.group}>
            <label>ID Type</label>
            <select value={formData.IDType || ''} disabled={isEdit} onChange={e => setFormData({ ...formData, IDType: e.target.value })}>
              <option value="SIN">SIN</option>
              <option value="SSN">SSN</option>
              <option value="DriversLicense">Driver's License</option>
            </select>
          </div>
          <div className={styles.group}>
            <label>ID Number</label>
            <input value={formData.IDNumber || ''} disabled={isEdit} required onChange={e => setFormData({ ...formData, IDNumber: e.target.value })} />
          </div>

          <input placeholder="First Name" value={formData.FirstName || ''} required onChange={e => setFormData({ ...formData, FirstName: e.target.value })} />
          <input placeholder="Middle Name" value={formData.MiddleName || ''} onChange={e => setFormData({ ...formData, MiddleName: e.target.value })} />
          <input placeholder="Last Name" value={formData.LastName || ''} required onChange={e => setFormData({ ...formData, LastName: e.target.value })} />

          <input type="number" placeholder="House #" value={formData.HouseNumber || ''} required onChange={e => setFormData({ ...formData, HouseNumber: e.target.value })} />
          <input placeholder="Street Name" value={formData.StreetName || ''} required onChange={e => setFormData({ ...formData, StreetName: e.target.value })} />
          <input placeholder="Apt #" value={formData.ApartmentNumber || ''} onChange={e => setFormData({ ...formData, ApartmentNumber: e.target.value })} />
          <input placeholder="Postal Code" value={formData.PostalCode || ''} required onChange={e => setFormData({ ...formData, PostalCode: e.target.value })} />
          <input placeholder="City" value={formData.City || ''} required onChange={e => setFormData({ ...formData, City: e.target.value })} />
          <input placeholder="Province" value={formData.Province || ''} required onChange={e => setFormData({ ...formData, Province: e.target.value })} />
          <input placeholder="Country" value={formData.Country || ''} required onChange={e => setFormData({ ...formData, Country: e.target.value })} />
        </div>

        <button type="submit" className={styles.saveBtn}>
          {isEdit ? 'Save Changes' : 'Create Customer'}
        </button>
      </form>
    </div>
  );
}

export default function EditPage() {
  return <Suspense><CustomerForm /></Suspense>;
}