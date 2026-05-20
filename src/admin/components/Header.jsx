import styles from "../styles/header.module.css";
import { FaBars, FaBell } from "react-icons/fa";

const Header = ({
  title,
  setSidebarOpen,
  notificationCount = 0,
  onBellClick,
}) => {
  return (
    <div className={styles.header}>
      {/* Left */}
      <div className={styles.left}>
        <FaBars className={styles.menu} onClick={() => setSidebarOpen(true)} />
        <h1>{title}</h1>
      </div>

      {/* Right */}
      <div className={styles.right}>
        <div className={styles.notification} onClick={onBellClick}>
          <FaBell />

          {/* Badge only shows if there are new bookings */}
          {notificationCount > 0 && (
            <span className={styles.badge}>
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
