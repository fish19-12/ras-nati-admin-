import { useNavigate } from "react-router-dom";
import styles from "../styles/sidebar.module.css";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaImage,
  FaStar,
  FaCalendar,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();

  const closeSidebar = () => setSidebarOpen(false);

  // ✅ Logout function
  const handleLogout = () => {
    // Remove token and username
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    // Close sidebar (if on mobile)
    closeSidebar();

    // Redirect to login page
    navigate("/login");
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.showOverlay : ""}`}
        onClick={closeSidebar}
      />

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
        <div>
          {/* Logo */}
          <h2 className={styles.logo}>
            Ras Nati <span>Admin</span>
          </h2>

          {/* Navigation Links */}
          <nav className={styles.nav}>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
              onClick={closeSidebar}
            >
              <FaHome /> Dashboard
            </NavLink>

            <NavLink
              to="/admin/gallery"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
              onClick={closeSidebar}
            >
              <FaImage /> Gallery
            </NavLink>

            <NavLink
              to="/admin/reviews"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
              onClick={closeSidebar}
            >
              <FaStar /> Reviews
            </NavLink>

            <NavLink
              to="/admin/bookings"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
              onClick={closeSidebar}
            >
              <FaCalendar /> Bookings
            </NavLink>
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className={styles.footer}>
          <button className={styles.logout} onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
