'use client';
import { useState, useEffect, Suspense } from 'react';
import styles from './manageHotels.module.css';

function HotelsContent() {
  const [hotels, setHotels] = useState([]);
  const [editingHotel, setEditingHotel] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchHotels = async () => {
    const res = await fetch('/api/manageHotels');
    const data = await res.json();
    setHotels(data);
  };

  useEffect(() => { fetchHotels(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData.entries());

    const method = editingHotel ? 'PUT' : 'POST';
    const res = await fetch('/api/manageHotels', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setEditingHotel(null);
      setShowForm(false);
      fetchHotels();
    } else {
      alert("Error saving hotel. Ensure ChainID exists.");
    }
  };

  const deleteHotel = async (h) => {
    if (!confirm(`Delete ${h.HotelName}? This will also delete all associated rooms.`)) return;
    await fetch(`/api/manageHotels?hotelId=${h.HotelID}&chainId=${h.ChainID}`, { method: 'DELETE' });
    fetchHotels();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Hotels Management</h1>
        <button className={styles.addBtn} onClick={() => { setEditingHotel(null); setShowForm(true); }}>+ Add Hotel</button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className={styles.formContainer}>
          <h3>{editingHotel ? `Edit ${editingHotel.HotelName}` : 'Register New Hotel'}</h3>
          <div className={styles.formGrid}>
            <div className={styles.inputGroup}>
              <label>Hotel ID</label>
              <input name="HotelID" defaultValue={editingHotel?.HotelID} readOnly={!!editingHotel} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Chain ID</label>
              <input name="ChainID" defaultValue={editingHotel?.ChainID} readOnly={!!editingHotel} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Hotel Name</label>
              <input name="HotelName" defaultValue={editingHotel?.HotelName} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Rating (1.0 - 5.0)</label>
              <input name="Rating" type="number" step="0.1" min="1" max="5" defaultValue={editingHotel?.Rating} required />
            </div>
            <div className={styles.inputGroup}>
              <label>City</label>
              <input name="City" defaultValue={editingHotel?.City} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Street Name</label>
              <input name="StreetName" defaultValue={editingHotel?.StreetName} required />
            </div>
            <div className={styles.inputGroup}>
              <label>House #</label>
              <input name="HouseNumber" type="number" defaultValue={editingHotel?.HouseNumber} required />
            </div>
            <input type="hidden" name="NumberOfRooms" defaultValue={editingHotel?.NumberOfRooms || 0} />
          </div>
          <div className={styles.formActions}>
            <button type="submit" className={styles.saveBtn}>Save Changes</button>
            <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Chain</th>
            <th>Hotel Name</th>
            <th>Location</th>
            <th>Rating</th>
            <th>Rooms</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {hotels.map(h => (
            <tr key={`${h.HotelID}-${h.ChainID}`}>
              <td>{h.ChainName}</td>
              <td><strong>{h.HotelName}</strong></td>
              <td>{h.City}, {h.Province}</td>
              <td>⭐ {h.Rating}</td>
              <td>{h.NumberOfRooms}</td>
              <td className={styles.actions}>
                <button className={styles.editBtn} onClick={() => { setEditingHotel(h); setShowForm(true); }}>Edit</button>
                <button className={styles.delBtn} onClick={() => deleteHotel(h)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ManageHotels() {
  return <Suspense fallback={<div>Loading Hotels...</div>}><HotelsContent /></Suspense>;
}