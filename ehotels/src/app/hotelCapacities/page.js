import React from 'react';
import styles from './hotelCapacities.module.css';
import Link from 'next/link';

export default async function AggregatedCapacitiesPage() {
    let aggCap = [];
    let error = null;

    try {
        const res = await fetch('http://localhost:3000/api/hotelCapacities', { cache: 'no-store' });

        if (!res.ok) {
            throw new Error('Failed to fetch the aggregated hotel capacities: ${res.status}');
        }
        aggCap = await res.json();
    } catch (err) {
        console.error("Fetch error:", err);
        error = "Could not load hotels. Please ensure the database is connected.";
    }

    return (
        <main className={styles.container}>
            <div className={styles.titleTop}>
                <span className={styles.title}>Aggregated Capacity of Our Hotels</span>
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
                    {Array.isArray(aggCap) && aggCap.map((aggCap) => (
                        <div key={aggCap.HotelID} className={styles.card}>
                            <h2 className={styles.cardTitle}> {aggCap.HotelName}</h2>
                            <p className={styles.location}>{aggCap.City}, {aggCap.Province}</p>
                            <div className={styles.footer}>
                                <span className={styles.aggCapText}>{aggCap.HotelCapacity} persons</span>
                                <Link href={`/roomSearchFilter`}>
                                    <button className={styles.bookBtn}>See Rooms</button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}