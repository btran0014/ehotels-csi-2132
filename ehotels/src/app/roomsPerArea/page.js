import React from 'react';
import styles from './roomsPerArea.module.css';
import Link from 'next/link';

export default async function RoomsPerAreaPage() {
    let counts = [];
    let error = null;

    try {
        const res = await fetch('http://localhost:3000/api/roomsPerArea', { cache: 'no-store' });

        if (!res.ok) {
            throw new Error('Failed to fetch the room count per area: ${res.status}');
        }
        counts = await res.json();
    } catch (err) {
        console.error("Fetch error:", err);
        error = "Could not load rooms. Please ensure the database is connected.";
    }

    return (
        <main className={styles.container}>
            <div className={styles.titleTop}>
                <span className={styles.title}>Number of Available Rooms in Each of Our Cities:</span>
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
                    {Array.isArray(counts) && counts.map((counts) => (
                        <div className={styles.card}>
                            <h2 className={styles.locationTitle}> {counts.City}, {counts.Province}</h2>
                            <span className={styles.roomsCount}> Rooms Available: {counts.RoomCount}</span></div>
                    ))}
                </div>
            )}
        </main>
    );
}