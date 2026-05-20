import { useEffect, useRef, useState } from "react";
import api from "../../services/api";
import styles from "../styles/bookings.module.css";

import {
  FaCheckCircle,
  FaClock,
  FaTrashAlt,
  FaDownload,
  FaCopy,
  FaCheck,
  FaUser,
  FaPhone,
  FaCalendarAlt,
  FaImage,
  FaGem,
  FaMapMarkerAlt,
  FaCommentDots,
  FaSyncAlt,
  FaTimes,
  FaWifi,
  FaDatabase,
  FaBell,
} from "react-icons/fa";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const STORAGE_KEY = "nhatty_bookings_cache";
const SEEN_KEY = "nhatty_seen_bookings";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [copiedNumber, setCopiedNumber] = useState("");

  // IMAGE PREVIEW
  const [previewImage, setPreviewImage] = useState(null);

  // NETWORK STATUS
  const [isOffline, setIsOffline] = useState(false);

  // 🔔 NOTIFICATION COUNT
  const [notificationCount, setNotificationCount] = useState(0);

  // 🔥 FIRST LOAD CONTROL
  const firstLoadRef = useRef(true);

  // =========================
  // 🔊 SOUND ALERT
  // =========================
  const playSound = () => {
    try {
      const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/beep_short.ogg",
      );

      audio.volume = 0.7;

      audio.play();
    } catch (err) {
      console.log("Sound blocked:", err);
    }
  };

  // =========================
  // 📱 PUSH NOTIFICATION
  // =========================
  const showPushNotification = async (booking) => {
    try {
      if (!("Notification" in window)) return;

      if (Notification.permission !== "granted") return;

      const registration = await navigator.serviceWorker.getRegistration();

      if (!registration) {
        console.log("No service worker registration found");
        return;
      }

      await registration.showNotification("New Booking Received 🔔", {
        body: `${booking.name} booked ${booking.services?.[0] || "a service"}`,

        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827392.png",

        badge: "https://cdn-icons-png.flaticon.com/512/1827/1827392.png",

        vibrate: [300, 100, 300],

        tag: booking._id,

        renotify: true,

        requireInteraction: true,

        silent: false,

        data: {
          url: "/admin/bookings",
        },
      });
    } catch (error) {
      console.log("Push notification failed:", error);
    }
  };

  // =========================
  // STORAGE HELPERS
  // =========================
  const getSeen = () => {
    return JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
  };

  const setSeen = (ids) => {
    localStorage.setItem(SEEN_KEY, JSON.stringify(ids));
  };

  // =========================
  // FETCH BOOKINGS
  // =========================
  const fetchBookings = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);

      // ========================================
      // MAIN BOOKINGS
      // ========================================
      const res = await api.get("/api/bookings");

      const fetchedBookings = res.data || [];

      // UPDATE STATE
      setBookings(fetchedBookings);

      // SAVE CACHE
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fetchedBookings));

      setIsOffline(false);

      // ========================================
      // 🔥 NEW BOOKING DETECTION
      // ========================================
      const seen = getSeen();

      const newBookings = fetchedBookings.filter((b) => !seen.includes(b._id));

      // 🚫 SKIP FIRST LOAD
      if (firstLoadRef.current) {
        const allIds = fetchedBookings.map((b) => b._id);

        setSeen(allIds);

        firstLoadRef.current = false;

        return;
      }

      // ========================================
      // 🔔 NEW BOOKINGS FOUND
      // ========================================
      if (newBookings.length > 0) {
        setNotificationCount((prev) => prev + newBookings.length);

        // 🔔 TOAST
        toast.info(`🔔 ${newBookings.length} new booking(s) received`, {
          position: "top-right",
        });

        // 🔊 SOUND
        playSound();

        // 📱 SHOW PUSH FOR EACH BOOKING
        for (const booking of newBookings) {
          await showPushNotification(booking);
        }

        // SAVE IDS
        const allIds = fetchedBookings.map((b) => b._id);

        setSeen(allIds);
      }
    } catch (error) {
      console.error(error);

      // ========================================
      // OFFLINE CACHE
      // ========================================
      const cachedBookings = localStorage.getItem(STORAGE_KEY);

      if (cachedBookings) {
        setBookings(JSON.parse(cachedBookings));

        toast.info("Offline mode • Showing cached bookings");

        setIsOffline(true);
      } else {
        toast.error("Failed to fetch bookings");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // COPY PHONE NUMBER
  // =========================
  const copyPhone = (phone) => {
    navigator.clipboard.writeText(phone);

    setCopiedNumber(phone);

    toast.success("Phone copied");

    setTimeout(() => {
      setCopiedNumber("");
    }, 2000);
  };

  // =========================
  // DELETE BOOKING
  // =========================
  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm("Delete this booking permanently?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/api/bookings/${id}`);

      const updatedBookings = bookings.filter((b) => b._id !== id);

      // UPDATE UI
      setBookings(updatedBookings);

      // UPDATE CACHE
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));

      toast.success("Booking deleted");
    } catch (error) {
      console.error(error);

      toast.error("Delete failed");
    }
  };

  // =========================
  // REGISTER SERVICE WORKER
  // =========================
  const registerServiceWorker = async () => {
    try {
      if ("serviceWorker" in navigator) {
        const registration = await navigator.serviceWorker.register("/sw.js");

        console.log("✅ Service Worker registered:", registration);

        // WAIT UNTIL READY
        await navigator.serviceWorker.ready;

        console.log("✅ Service Worker ready");

        toast.success("Notification system ready 🔔");
      }
    } catch (error) {
      console.log("❌ Service Worker registration failed:", error);
    }
  };

  // =========================
  // ENABLE NOTIFICATIONS
  // =========================
  const enableNotifications = async () => {
    try {
      if (!("Notification" in window)) {
        toast.error("This browser does not support notifications");

        return;
      }

      const permission = await Notification.requestPermission();

      if (permission === "granted") {
        toast.success("Notifications enabled 🔔");
      } else {
        toast.error("Notification permission denied");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // PAGE VISIBILITY DETECTION
  // =========================
  useEffect(() => {
    const handleVisibility = () => {
      if (!document.hidden) {
        fetchBookings(false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // =========================
  // NETWORK DETECTION
  // =========================
  useEffect(() => {
    const goOnline = () => {
      setIsOffline(false);

      toast.success("Internet connection restored");

      fetchBookings(false);
    };

    const goOffline = () => {
      setIsOffline(true);

      toast.error("You are offline");
    };

    window.addEventListener("online", goOnline);

    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);

      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // =========================
  // FIRST LOAD
  // =========================
  useEffect(() => {
    const initialize = async () => {
      // REGISTER SERVICE WORKER
      await registerServiceWorker();

      // ENABLE NOTIFICATIONS
      await enableNotifications();

      // LOAD CACHE FIRST
      const cachedBookings = localStorage.getItem(STORAGE_KEY);

      if (cachedBookings) {
        setBookings(JSON.parse(cachedBookings));

        setLoading(false);
      }

      // FETCH BOOKINGS
      fetchBookings(false);
    };

    initialize();
  }, []);

  // =========================
  // AUTO REFRESH
  // =========================
  useEffect(() => {
    const interval = setInterval(() => {
      fetchBookings(false);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <ToastContainer position="top-right" autoClose={2500} theme="dark" />

      {/* IMAGE PREVIEW MODAL */}
      {previewImage && (
        <div
          className={styles.previewModal}
          onClick={() => setPreviewImage(null)}
        >
          <div
            className={styles.previewContent}
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE */}
            <button
              className={styles.closePreview}
              onClick={() => setPreviewImage(null)}
            >
              <FaTimes />
            </button>

            {/* IMAGE */}
            <img
              src={previewImage}
              alt="preview"
              className={styles.previewImage}
            />
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className={styles.topHeader}>
        <div>
          <h1 className={styles.title}>Bookings Dashboard</h1>

          <p className={styles.subtitle}>Manage appointments professionally</p>
        </div>

        <div className={styles.headerActions}>
          {/* 🔔 NOTIFICATION */}
          <div
            className={styles.onlineBadge}
            style={{
              position: "relative",
              cursor: "pointer",
            }}
            onClick={() => setNotificationCount(0)}
          >
            <FaBell />

            {notificationCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  background: "#ff0033",
                  color: "white",
                  borderRadius: "50%",
                  width: "22px",
                  height: "22px",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  boxShadow: "0 0 10px rgba(255,0,51,0.7)",
                }}
              >
                {notificationCount}
              </span>
            )}
          </div>

          {/* OFFLINE STATUS */}
          {isOffline ? (
            <div className={styles.offlineBadge}>
              <FaDatabase />
              Cached Mode
            </div>
          ) : (
            <div className={styles.onlineBadge}>
              <FaWifi />
              Live
            </div>
          )}

          {/* REFRESH */}
          <button onClick={() => fetchBookings()} className={styles.refreshBtn}>
            <FaSyncAlt />
          </button>

          {/* TOTAL */}
          <div className={styles.totalCard}>
            <span>Total Bookings</span>

            <h2>{bookings.length}</h2>
          </div>
        </div>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className={styles.loadingBox}>
          <div className={styles.loader}></div>

          <p>Loading bookings...</p>
        </div>
      ) : bookings.length === 0 ? (
        <div className={styles.empty}>
          <h3>No bookings yet</h3>

          <p>Customer bookings will appear here.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {bookings.map((b) => (
            <div key={b._id} className={styles.card}>
              {/* TOP */}
              <div className={styles.cardTop}>
                <div>
                  <h2 className={styles.customerName}>
                    <FaUser /> {b.name}
                  </h2>

                  <span className={styles.bookingDate}>
                    {new Date(b.createdAt).toLocaleString()}
                  </span>
                </div>

                <span className={styles.pending}>{b.status || "Pending"}</span>
              </div>

              {/* MAIN INFO */}
              <div className={styles.quickInfo}>
                {/* PHONE */}
                <div className={styles.quickCard}>
                  <div className={styles.quickLabel}>
                    <FaPhone />
                    Phone
                  </div>

                  <div className={styles.phoneRow}>
                    <span>{b.phone}</span>

                    <button
                      onClick={() => copyPhone(b.phone)}
                      className={styles.copyBtn}
                    >
                      {copiedNumber === b.phone ? <FaCheck /> : <FaCopy />}
                    </button>
                  </div>
                </div>

                {/* DATE */}
                <div className={styles.quickCard}>
                  <div className={styles.quickLabel}>
                    <FaCalendarAlt />
                    Date
                  </div>

                  <span>
                    {b.date ? new Date(b.date).toLocaleDateString() : "No date"}
                  </span>
                </div>

                {/* TIME */}
                <div className={styles.quickCard}>
                  <div className={styles.quickLabel}>
                    <FaClock />
                    Time
                  </div>

                  <span>
                    {b.timePeriod ? `${b.timePeriod} • ${b.time}` : b.time}
                  </span>
                </div>

                {/* SERVICE */}
                <div className={styles.quickCard}>
                  <div className={styles.quickLabel}>
                    <FaGem />
                    Service
                  </div>

                  <span className={styles.serviceText}>
                    {b.services?.length
                      ? b.services.join(", ")
                      : b.service?.length
                        ? b.service.join(", ")
                        : "No service"}
                  </span>
                </div>
              </div>

              {/* EXTRA INFO */}
              {(b.outdoorAddress || b.cityLocation || b.message) && (
                <div className={styles.extraSection}>
                  {b.outdoorAddress && (
                    <div className={styles.extraItem}>
                      <FaMapMarkerAlt />

                      <span>{b.outdoorAddress}</span>
                    </div>
                  )}

                  {b.cityLocation && (
                    <div className={styles.extraItem}>
                      <FaMapMarkerAlt />

                      <span>{b.cityLocation}</span>
                    </div>
                  )}

                  {b.message && (
                    <div className={styles.messageBox}>
                      <FaCommentDots />

                      <p>{b.message}</p>
                    </div>
                  )}
                </div>
              )}

              {/* PAYMENT */}
              {b.paymentPhotoUrl && (
                <div className={styles.paymentSection}>
                  <div className={styles.paymentHeader}>
                    <h3>
                      <FaImage />
                      Payment Proof
                    </h3>

                    <a
                      href={b.paymentPhotoUrl}
                      download
                      className={styles.download}
                    >
                      <FaDownload />
                    </a>
                  </div>

                  {/* IMAGE PREVIEW */}
                  <div
                    className={styles.imageWrapper}
                    onClick={() => setPreviewImage(b.paymentPhotoUrl)}
                  >
                    <img
                      src={b.paymentPhotoUrl}
                      alt="payment proof"
                      className={styles.paymentImage}
                    />

                    <div className={styles.imageOverlay}>Click To Preview</div>
                  </div>
                </div>
              )}

              {/* ACTIONS */}
              <div className={styles.actions}>
                <button className={styles.confirmBtn}>
                  <FaCheckCircle />
                  Confirm
                </button>

                <button className={styles.pendingBtn}>
                  <FaClock />
                  Pending
                </button>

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
