'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './booking.module.css';

function BookingForm() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get('roomId');

  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    idType: 'SIN',
    idNumber: '',
    startDate: '',
    endDate: ''
  });

  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Processing...');

    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, roomId })
    });

    if (res.ok) {
      setStatus('Success! Your room is booked.');
    } else {
      setStatus('Error: Could not complete booking.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1>Book a Room</h1>

        <div className={styles.row}>
          <input name="firstName" placeholder="First Name" required onChange={handleChange} />
          <input name="middleName" placeholder="Middle Name (Optional)" onChange={handleChange} />
          <input name="lastName" placeholder="Last Name" required onChange={handleChange} />
        </div>

        <div className={styles.row}>
          <select name="idType" onChange={handleChange}>
            <option value="SIN">SIN</option>
            <option value="SSN">SSN</option>
            <option value="DriversLicense">Driver's License</option>
          </select>
          <input name="idNumber" placeholder="ID Number" required onChange={handleChange} />
        </div>

        <div className={styles.row}>
          <label>Check-in</label>
          <input type="date" name="startDate" required onChange={handleChange} />
          <label>Check-out</label>
          <input type="date" name="endDate" required onChange={handleChange} />
        </div>

        <button type="submit" className={styles.submitBtn}>Confirm Booking</button>
        {status && <p className={styles.status}>{status}</p>}
      </form>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingForm />
    </Suspense>
  );
}