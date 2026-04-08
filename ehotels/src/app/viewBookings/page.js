'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './viewBookings.module.css';

export default function ViewBookings() {
  const [bookings, setBookings] = useState([]);
  const [filters, setFilters] = useState({ idType: '', idNumber: '' });

  const fetchBookings = async () => {
    const query = new URLSearchParams(filters).toString();
    const res = await fetch(`/api/viewBookings?${query}`);
    const data = await res.json();
    if (Array.isArray(data)) setBookings(data);
  };

  useEffect(() => {
    fetchBookings();
  }, [filters]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Booking Management</h1>
        <div className={styles.filterBar}>
          <select name="idType" onChange={handleChange}>
            <option value="">All ID Types</option>
            <option value="SIN">SIN</option>
            <option value="SSN">SSN</option>
            <option value="DriversLicense">Driver's License</option>
          </select>
          <input
            name="idNumber"
            placeholder="Search by ID Number..."
            onChange={handleChange}
          />
        </div>
      </header>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer ID</th>
            <th>Room</th>
            <th>Dates</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.BookingID}>
              <td>{b.BookingID}</td>
              <td><small>{b.Customer_IDType}:</small> <br /> {b.Customer_IDNumber}</td>
              <td>{b.RoomID} <br /> <small>{b.HotelID}</small></td>
              <td>{new Date(b.StartDate).toLocaleDateString()} - {new Date(b.EndDate).toLocaleDateString()}</td>
              <td>
                <Link href={`/renting?bookingId=${b.BookingID}&roomId=${b.RoomID}&hotelId=${b.HotelID}&chainId=${b.ChainID}&customerType=${b.Customer_IDType}&customerNumber=${b.Customer_IDNumber}`}>
                  <button className={styles.rentBtn}>RENT</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {bookings.length === 0 && <p className={styles.empty}>No bookings found matching those criteria.</p>}
    </div>
  );
}