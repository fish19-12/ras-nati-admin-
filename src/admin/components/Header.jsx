import styles from "../styles/header.module.css";
import { FaBars, FaBell } from "react-icons/fa";

const Header = ({ title, setSidebarOpen }) => {
  return (
    <div className={styles.header}>
      {/* Left: Hamburger + Page Title */}
      <div className={styles.left}>
        <FaBars className={styles.menu} onClick={() => setSidebarOpen(true)} />
        <h1>{title}</h1>
      </div>

      {/* Right: Notification Icon */}
      <div className={styles.right}>
        <div className={styles.notification}>
          <FaBell />
          <span className={styles.badge}>3</span> {/* Notification count */}
        </div>
      </div>
    </div>
  );
};

export default Header;
