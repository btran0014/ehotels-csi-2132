import Link from 'next/link';
import styles from './home.module.css';

export default function HomePage() {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <h1>Welcome to e-Hotels</h1>
        <p>Your gateway to a comfortable stay across Canada.</p>
      </header>

      <main className={styles.grid}>
        <Link href="/roomSearchFilter" className={styles.card}>
          <div className={styles.icon}>🔍</div>
          <h3>Find a Room</h3>
          <p>Search by dates, price, and hotel category to find your perfect match.</p>
        </Link>

        <Link href="/roomsPerArea" className={styles.card}>
          <div className={styles.icon}>📍</div>
          <h3>Browse by City</h3>
          <p>View all available rooms categorized by major areas and cities.</p>
        </Link>

        <Link href="/hotelCapacities" className={styles.card}>
          <div className={styles.icon}>🏨</div>
          <h3>Hotel Statistics</h3>
          <p>View the total capacity and room counts for each of our hotel locations.</p>
        </Link>
      </main>

      <footer className={styles.footer}>
        <Link href="/employeeHome" className={styles.employeeLink}>
          Are you an employee?
        </Link>
      </footer>
    </div>
  );
}