'use client';
import { useState, useEffect } from 'react';
import styles from './roomSearchFilter.module.css';
import Link from 'next/link';

export default function SearchPage() {
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    city: '',
    capacity: '',
    chain: '',
    rating: '',
    numRooms: '',
    price: '1000',
    startDate: '',
    endDate: ''
  });

  const fetchRooms = async () => {
    const query = new URLSearchParams(filters).toString();
    const res = await fetch(`/api/roomSearchFilter?${query}`);
    const data = await res.json();
    if (Array.isArray(data)) setRooms(data);
  };

  useEffect(() => {
    fetchRooms();
  }, [filters]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <h2>Filter Rooms</h2>

        <label>City</label>
        <input name="city" placeholder="e.g. Toronto" onChange={handleChange} />

        <label>Min Capacity</label>
        <input type="number" name="capacity" onChange={handleChange} />

        <label>Hotel Chain</label>
        <input name="chain" placeholder="e.g. Hilton" onChange={handleChange} />

        <label>Min Star Rating</label>
        <select name="rating" onChange={handleChange}>
          <option value="">Any</option>
          <option value="1">1 Star</option>
          <option value="2">2 Star</option>
          <option value="3">3 Stars</option>
          <option value="4">4 Stars</option>
          <option value="5">5 Stars</option>
        </select>

        <label>Max Price: ${filters.price}</label>
        <input type="range" name="price" min="0" max="1000" step="10" onChange={handleChange} />

        <div className={styles.dates}>
          <label>Start Date</label>
          <input type="date" name="startDate" onChange={handleChange} />
          <label>End Date</label>
          <input type="date" name="endDate" onChange={handleChange} />
        </div>
      </aside>

      <main className={styles.results}>
        <div className={styles.titleTop}>
          <h1>{rooms.length} Rooms Available</h1>
          <Link href="/">
            <button className={styles.homeBtn}>HOME</button>
          </Link>
        </div>
        <div className={styles.grid}>
          {rooms.map((room) => (
            <div key={room.RoomID} className={styles.card}>
              <h3>Room {room.RoomNumber} - {room.ChainName}</h3>
              <p>{room.City} • {room.Rating} Stars</p>
              <p className={styles.price}>${room.Price} / night</p>
              <Link href={`/booking?roomId=${room.RoomID}`}>
                <button className={styles.bookBtn}>Book Now</button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}