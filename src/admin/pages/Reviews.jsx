import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import styles from "../styles/reviews.module.css";

const Reviews = () => {
  const API = `${import.meta.env.VITE_API_URL}/api/reviews`;

  const [reviews, setReviews] = useState([]);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const [newReview, setNewReview] = useState({
    name: "",
    role: "Customer",
    message: "",
    rating: 5,
    photo: null,
  });

  // Fetch reviews
  const fetchReviews = async () => {
    try {
      const res = await axios.get(API);
      setReviews(res.data);
    } catch (err) {
      console.error("Fetch reviews error:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Handle photo preview
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setNewReview((prev) => ({
      ...prev,
      photo: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  // Submit review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newReview.name || !newReview.message || !newReview.photo) {
      alert("Please fill all fields and upload photo");
      return;
    }

    const formData = new FormData();
    formData.append("name", newReview.name);
    formData.append("role", newReview.role);
    formData.append("comment", newReview.message);
    formData.append("rating", newReview.rating);
    formData.append("photo", newReview.photo);

    try {
      setLoading(true);

      const res = await axios.post(API, formData);

      // Add new review to UI
      setReviews((prev) => [res.data, ...prev]);

      // Reset form
      setNewReview({
        name: "",
        role: "Customer",
        message: "",
        rating: 5,
        photo: null,
      });

      setPreview(null);
    } catch (err) {
      console.error("Upload review error:", err);
      alert("Failed to add review");
    } finally {
      setLoading(false);
    }
  };

  // Delete review
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review?")) return;

    try {
      await axios.delete(`${API}/${id}`);

      setReviews((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.error("Delete review error:", err);
      alert("Failed to delete review");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        Admin Reviews
      </h1>

      {/* Add Review Form */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={newReview.name}
          onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Role"
          value={newReview.role}
          onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
          required
        />

        <input
          type="number"
          placeholder="Rating (1-5)"
          min={1}
          max={5}
          value={newReview.rating}
          onChange={(e) =>
            setNewReview({ ...newReview, rating: e.target.value })
          }
          required
        />

        <textarea
          placeholder="Message"
          value={newReview.message}
          onChange={(e) =>
            setNewReview({ ...newReview, message: e.target.value })
          }
          required
        />

        <input type="file" accept="image/*" onChange={handlePhotoChange} />

        {preview && (
          <img src={preview} alt="Preview" className={styles.preview} />
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded hover:bg-yellow-500 transition"
        >
          {loading ? "Uploading..." : "Add Review"}
        </button>
      </form>

      {/* Reviews Grid */}
      <div className={`${styles.grid} mt-10`}>
        {reviews.map((rev) => (
          <motion.div
            key={rev._id}
            whileHover={{ scale: 1.03 }}
            className={`${styles.card} flex flex-col md:flex-row`}
          >
            {rev.photoUrl && (
              <img
                src={rev.photoUrl}
                alt={rev.name}
                className="w-full md:w-1/3 h-48 md:h-auto object-cover rounded-md md:rounded-l-md"
              />
            )}

            <div className="p-4 flex flex-col justify-between md:w-2/3">
              <div>
                <h3 className="font-bold text-lg">{rev.name}</h3>
                <span className="text-gray-500">{rev.role}</span>

                <p className="mt-2 text-gray-700">{rev.comment}</p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <p className="text-yellow-500 font-semibold">
                  ⭐ {rev.rating || 5}
                </p>

                <button
                  onClick={() => handleDelete(rev._id)}
                  className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
