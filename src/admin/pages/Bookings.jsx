import { useEffect, useState } from "react";
import api from "../../services/api";
import styles from "../styles/bookings.module.css";
import { FaCheckCircle, FaClock, FaTrashAlt, FaDownload } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch bookings
  const fetchBookings = async () => {
    try {
      const res = await api.get("/api/bookings");
      setBookings(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  // Delete booking
  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm("Delete this booking?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/api/bookings/${id}`);

      // Remove booking instantly from UI
      setBookings((prev) => prev.filter((b) => b._id !== id));

      toast.success("Booking deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className={styles.container}>
      <ToastContainer />

      <h1 className={styles.title}>Bookings Dashboard</h1>

      {loading ? (
        <p className={styles.message}>Loading...</p>
      ) : bookings.length === 0 ? (
        <p className={styles.message}>No bookings yet</p>
      ) : (
        <div className={styles.grid}>
          {bookings.map((b) => (
            <div key={b._id} className={styles.card}>
              {/* Header */}
              <div className={styles.header}>
                <h2>{b.name}</h2>

                <span
                  className={`${styles.status} ${
                    b.status === "confirmed" ? styles.confirmed : styles.pending
                  }`}
                >
                  {b.status || "pending"}
                </span>
              </div>

              {/* Info */}
              <div className={styles.info}>
                <p>📞 {b.phone}</p>

                <p>
                  📅{" "}
                  {b.date ? new Date(b.date).toLocaleDateString() : "No date"}
                </p>

                <p>⏰ {b.time || "No time"}</p>

                <p className={styles.services}>
                  {b.service?.length ? b.service.join(", ") : "No services"}
                </p>
              </div>

              {/* Payment Photo */}
              {b.paymentPhotoUrl && (
                <div className={styles.payment}>
                  <a href={b.paymentPhotoUrl} target="_blank" rel="noreferrer">
                    <img src={b.paymentPhotoUrl} alt="payment proof" />
                  </a>

                  <a
                    href={b.paymentPhotoUrl}
                    download
                    className={styles.download}
                  >
                    <FaDownload /> Download
                  </a>
                </div>
              )}

              {/* Actions */}
              <div className={styles.actions}>
                <div className={styles.leftActions}>
                  <button className={styles.iconBtn}>
                    <FaCheckCircle />
                  </button>

                  <button className={styles.iconBtn}>
                    <FaClock />
                  </button>
                </div>

                <button
                  onClick={() => deleteBooking(b._id)}
                  className={styles.delete}
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;
