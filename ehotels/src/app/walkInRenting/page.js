'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './walkInRenting.module.css';

export default function AvailableRooms() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState({ chain: '', hotelName: '' });

  const fetchAvailable = async () => {
    const query = new URLSearchParams(search).toString();
    const res = await fetch(`/api/walkInRenting?${query}`);
    const data = await res.json();
    if (Array.isArray(data)) setRooms(data);
  };

  useEffect(() => {
    fetchAvailable();
  }, [search]);

  const handleInputChange = (e) => {
    setSearch({ ...search, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Walk-in Availability</h1>
        <div className={styles.searchBar}>
          <input
            name="chain"
            placeholder="Filter by Chain..."
            onChange={handleInputChange}
          />
          <input
            name="hotelName"
            placeholder="Filter by Hotel Name..."
            onChange={handleInputChange}
          />
        </div>
      </header>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Chain</th>
            <th>Hotel</th>
            <th>Room #</th>
            <th>Capacity</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((r) => (
            <tr key={`${r.RoomID}_${r.HotelID}`}>
              <td>{r.ChainName}</td>
              <td>{r.HotelName} <br /> <small>{r.City}</small></td>
              <td className={styles.bold}>{r.RoomNumber}</td>
              <td>{r.Capacity} Persons</td>
              <td>${r.Price}</td>
              <td>
                <Link href={`/renting?roomId=${r.RoomID}&hotelId=${r.HotelID}&chainId=${r.ChainID}&walkin=true`}>
                  <button className={styles.rentBtn}>DIRECT RENT</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rooms.length === 0 && <p className={styles.empty}>No rooms currently available for these filters.</p>}
    </div>
  );
}