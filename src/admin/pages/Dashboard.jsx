import { useNavigate } from "react-router-dom";
import { FaImages, FaCalendarAlt, FaStar, FaVideo } from "react-icons/fa";

import styles from "../styles/dashboard.module.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const menu = [
    {
      title: "Bookings",
      desc: "Manage all customer appointments",
      icon: <FaCalendarAlt />,
      path: "/admin/bookings",
      color: "#facc15",
    },
    {
      title: "Gallery",
      desc: "Upload & manage hairstyle photos",
      icon: <FaImages />,
      path: "/admin/gallery",
      color: "#60a5fa",
    },
    {
      title: "Reviews",
      desc: "Customer feedback & ratings",
      icon: <FaStar />,
      path: "/admin/reviews",
      color: "#f472b6",
    },
    {
      title: "Tutorials",
      desc: "Barber learning content",
      icon: <FaVideo />,
      path: "/admin/tutorials",
      color: "#34d399",
    },
  ];

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Nhatty The Barber</h1>
        <p className={styles.subtitle}>Admin Dashboard Control Center</p>
      </div>

      {/* Menu Grid */}
      <div className={styles.grid}>
        {menu.map((item, index) => (
          <div
            key={index}
            className={styles.card}
            onClick={() => navigate(item.path)}
            style={{ borderColor: item.color }}
          >
            <div className={styles.icon} style={{ color: item.color }}>
              {item.icon}
            </div>

            <h2>{item.title}</h2>
            <p>{item.desc}</p>

            <button
              className={styles.button}
              style={{ background: item.color }}
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
