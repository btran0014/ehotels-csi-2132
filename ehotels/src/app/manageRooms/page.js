'use client';
import { useState, useEffect } from 'react';
import styles from './manageRooms.module.css';

export default function ManageRooms() {
    const [data, setData] = useState([]);
    const [editingItem, setEditingItem] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const fetchItems = async () => {
        const res = await fetch('/api/manageRooms');
        setData(await res.json());
    };

    useEffect(() => { fetchItems(); }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = Object.fromEntries(formData.entries());

        const method = editingItem ? 'PUT' : 'POST';
        await fetch('/api/manageRooms', {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        setEditingItem(null);
        setShowForm(false);
        fetchItems();
    };

    const deleteItem = async (room) => {
        if (!confirm("Delete this room?")) return;
        await fetch(`/api/manageRooms?id=${room.RoomID}&hId=${room.HotelID}&cId=${room.ChainID}`, { method: 'DELETE' });
        fetchItems();
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Rooms Inventory</h1>
                <button className={styles.addBtn} onClick={() => { setEditingItem(null); setShowForm(true); }}>+ Add Room</button>
            </div>

            {showForm && (
                <form onSubmit={handleSave} className={styles.formContainer}>
                    <h3>{editingItem ? 'Edit Room' : 'New Room'}</h3>
                    <div className={styles.formGrid}>
                        <input name="RoomID" placeholder="Room ID" defaultValue={editingItem?.RoomID} readOnly={!!editingItem} required />
                        <input name="HotelID" placeholder="Hotel ID" defaultValue={editingItem?.HotelID} readOnly={!!editingItem} required />
                        <input name="ChainID" placeholder="Chain ID" defaultValue={editingItem?.ChainID} readOnly={!!editingItem} required />
                        <input name="Price" type="number" step="0.01" placeholder="Price" defaultValue={editingItem?.Price} required />
                        <select name="RoomStatus" defaultValue={editingItem?.RoomStatus || 'Available'}>
                            <option value="Available">Available</option>
                            <option value="Unavailable">Unavailable</option>
                        </select>
                    </div>
                    <div className={styles.formActions}>
                        <button type="submit" className={styles.saveBtn}>Save Room</button>
                        <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </form>
            )}

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Hotel</th>
                        <th>Room #</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(item => (
                        <tr key={`${item.RoomID}-${item.HotelID}`}>
                            <td>{item.HotelName}</td>
                            <td>{item.RoomNumber}</td>
                            <td>${item.Price}</td>
                            <td>{item.RoomStatus}</td>
                            <td className={styles.actions}>
                                <button className={styles.editBtn} onClick={() => { setEditingItem(item); setShowForm(true); }}>Edit</button>
                                <button className={styles.delBtn} onClick={() => deleteItem(item)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}