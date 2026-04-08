import Link from 'next/link';
import styles from './employeeHome.module.css';

export default function EmployeeHome() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <span>Employee Portal</span>
        <Link href="/" className={styles.backLink}>Exit to Customer View</Link>
      </nav>

      <main className={styles.content}>
        <header className={styles.header}>
          <h1>Management Dashboard</h1>
          <p>System-wide control for bookings, assets, and personnel.</p>
        </header>

        <div className={styles.actionGrid}>
          <div className={styles.actionCard}>
            <h3>Manage Bookings</h3>
            <p>View, filter by ID, and convert bookings to active Renting records.</p>
            <Link href="/viewBookings" className={styles.btn}>View All Bookings</Link>
          </div>

          <div className={styles.actionCard}>
            <h3>Room Availability</h3>
            <p>Browse rooms by chain and name. Direct Renting for walk-ins.</p>
            <Link href="/walkInRenting" className={styles.btn}>Check Availability</Link>
          </div>

          <div className={styles.actionCard}>
            <h3>Customer Database</h3>
            <p>Search, sort, modify, or delete customer profile information.</p>
            <Link href="/customerRegistry" className={styles.btn}>Manage Customers</Link>
          </div>

          <div className={styles.actionCard}>
            <h3>Hotels Management</h3>
            <p>Modify hotel details, add new locations, and sort by Chain Name.</p>
            <Link href="/manageHotels" className={styles.btn}>Manage Hotels</Link>
          </div>

          <div className={styles.actionCard}>
            <h3>Rooms Management</h3>
            <p>Insert new rooms or update existing inventory. Sort by Hotel Name.</p>
            <Link href="/manageRooms" className={styles.btn}>Manage Rooms</Link>
          </div>

          <div className={styles.actionCard}>
            <h3>Employee Database</h3>
            <p>Maintain staff data. Sort by Last Name, First Name, or ID Type.</p>
            <Link href="/manageEmployees" className={styles.btn}>Manage Employees</Link>
          </div>
        </div>
      </main>
    </div>
  );
}