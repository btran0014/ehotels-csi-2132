'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from './renting.module.css';

function RentingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const roomId = searchParams.get('roomId') || '';
  const hotelId = searchParams.get('hotelId') || '';
  const chainId = searchParams.get('chainId') || '';
  const bookingId = searchParams.get('bookingId') || '';
  const customerTypeUrl = searchParams.get('customerType') || '';
  const customerNumberUrl = searchParams.get('customerNumber') || '';

  const [formData, setFormData] = useState({
    RentingID: `RENT_${Date.now()}`,
    Customer_IDType: 'SIN',
    Customer_IDNumber: '',
    EmployeeIDType: 'SIN',
    EmployeeIDNumber: '',
    StartDate: new Date().toISOString().split('T')[0],
    EndDate: '',
    PaymentType: 'VISA',
    CardNumber: ''
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      Customer_IDType: customerTypeUrl || prev.Customer_IDType,
      Customer_IDNumber: customerNumberUrl || prev.Customer_IDNumber
    }));
  }, [customerTypeUrl, customerNumberUrl]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      RoomID: roomId,
      HotelID: hotelId,
      ChainID: chainId,
      BookingID: bookingId,
      PaymentStatus: `PAID`
    };

    const res = await fetch('/api/renting', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      alert("Check-in Complete!");
      router.push('/employeeHome');
    } else {
      const err = await res.json();
      alert("Error: " + err.error);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.rentingForm}>
        <h1>Finalize Rental</h1>

        <div className={styles.infoSummary}>
          <p><strong>Room:</strong> {roomId} | <strong>Hotel:</strong> {hotelId}</p>
          {bookingId && <p><strong>Linked Booking:</strong> {bookingId}</p>}
        </div>

        <section className={styles.section}>
          <h3>Customer Details</h3>
          <div className={styles.grid}>
            <select
              value={formData.Customer_IDType}
              disabled={!!customerTypeUrl}
              onChange={e => setFormData({ ...formData, Customer_IDType: e.target.value })}
              required>
              <option value="SIN">SIN</option>
              <option value="SSN">SSN</option>
              <option value="Driver's License">Driver's License</option>
            </select>
            <input
              placeholder="ID Number"
              value={formData.Customer_IDNumber}
              required
              disabled={!!customerNumberUrl}
              onChange={e => setFormData({ ...formData, Customer_IDNumber: e.target.value })}
            />
          </div>
          {customerTypeUrl && <small className={styles.hint}>Customer ID verified from booking.</small>}
        </section>

        <section className={styles.section}>
          <h3>Stay Dates</h3>
          <div className={styles.grid}>
            <div>
              <label className={styles.label}>Check-in</label>
              <input type="date" value={formData.StartDate} required onChange={e => setFormData({ ...formData, StartDate: e.target.value })} />
            </div>
            <div>
              <label className={styles.label}>Check-out</label>
              <input type="date" required onChange={e => setFormData({ ...formData, EndDate: e.target.value })} />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h3>Payment & Employee Sign-off</h3>
          <div className={styles.grid}>
            <select onChange={e => setFormData({ ...formData, PaymentType: e.target.value })}>
              <option value="VISA">VISA</option>
              <option value="MasterCard">MasterCard</option>
              <option value="AMEX">AMEX</option>
            </select>
            <input placeholder="Card Number" required onChange={e => setFormData({ ...formData, CardNumber: e.target.value })} />

            <select
              value={formData.EmployeeIDType}
              onChange={e => setFormData({ ...formData, EmployeeIDType: e.target.value })}
              required
            >
              <option value="SIN">SIN</option>
              <option value="SSN">SSN</option>
              <option value="Driver's License">Driver's License</option>
            </select>
            <input placeholder="Emp. ID Number" required onChange={e => setFormData({ ...formData, EmployeeIDNumber: e.target.value })} />
          </div>
        </section>

        <button type="submit" className={styles.submitBtn}>Complete Check-in</button>
      </form>
    </div>
  );
}

export default function RentingPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RentingForm />
    </Suspense>
  );
}