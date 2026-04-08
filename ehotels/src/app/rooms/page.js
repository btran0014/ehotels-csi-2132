import React from 'react';
import styles from './rooms.module.css';
import Link from 'next/link';

export default async function RoomsPage() {
    let rooms = [];
    let error = null;

    try {
        const res = await fetch('http://localhost:3000/api/rooms', { cache: 'no-store' });

        if (!res.ok) {
            throw new Error('Failed to fetch rooms: ${res.status}');
        }
        rooms = await res.json();
    } catch (err) {
        console.error("Fetch error:", err);
        error = "Could not load rooms. PLease ensure the database is connected.";
    }

    return (
        <main className={styles.container}>
            <div className={styles.titleTop}>
                <span className={styles.title}>Hotel Availability</span>
                <Link href="/">
                    <button className={styles.homeBtn}>HOME</button>
                </Link>
            </div>

            {error ? (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            ) : (
                <div className={styles.grid}>
                    {Array.isArray(rooms) && rooms.map((room) => (
                        <div key={room.RoomID} className={styles.card}>
                            <h2 className={styles.roomTitle}> Room {room.RoomNumber}, {room.HotelName}</h2>
                            <p className={styles.location}>{room.City}, {room.Province}</p>
                            <div className={styles.footer}>
                                <span className={styles.price}>${room.Price}</span>
                                <button className={styles.bookBtn}>Book Now</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}