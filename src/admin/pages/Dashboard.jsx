import { FaCalendar, FaImage, FaStar, FaUsers } from "react-icons/fa";
import styles from "../styles/dashboard.module.css";

const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      <h2 className={styles.title}>Dashboard Overview</h2>

      {/* Stats Cards */}
      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardIcon}>
            <FaCalendar />
          </div>
          <div>
            <h3>120</h3>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>
            <FaImage />
          </div>
          <div>
            <h3>45</h3>
            <p>Gallery Images</p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>
            <FaStar />
          </div>
          <div>
            <h3>30</h3>
            <p>Reviews</p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>
            <FaUsers />
          </div>
          <div>
            <h3>80</h3>
            <p>Customers</p>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className={styles.grid}>
        {/* Recent Bookings */}
        <div className={styles.tableCard}>
          <h3>Recent Bookings</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John</td>
                <td>Hair Cut</td>
                <td>2026-03-20</td>
                <td className={styles.status}>Pending</td>
              </tr>
              <tr>
                <td>Mike</td>
                <td>Beard Trim</td>
                <td>2026-03-21</td>
                <td className={styles.done}>Done</td>
              </tr>
              <tr>
                <td>David</td>
                <td>Hair Color</td>
                <td>2026-03-22</td>
                <td className={styles.status}>Pending</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Latest Reviews */}
        <div className={styles.tableCard}>
          <h3>Latest Reviews</h3>
          <div className={styles.review}>
            <p>"Very good service!"</p>
            <span>- John</span>
          </div>
          <div className={styles.review}>
            <p>"Best barber shop."</p>
            <span>- Mike</span>
          </div>
          <div className={styles.review}>
            <p>"Clean and professional."</p>
            <span>- David</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
