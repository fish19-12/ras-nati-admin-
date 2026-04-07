import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import styles from "../styles/adminGallery.module.css";

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true); // For loading text

  // Fetch gallery images once
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/gallery`,
        );
        setImages(res.data);
      } catch (err) {
        console.error("Failed to fetch gallery images:", err);
      } finally {
        setFetching(false);
      }
    };
    fetchImages();
  }, []);

  // Handle file selection & preview
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) setPreview(URL.createObjectURL(selected));
    else setPreview(null);
  };

  // Upload new image
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) return alert("Provide a title and image");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);

    try {
      setLoading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/gallery`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      setImages([res.data, ...images]);
      setTitle("");
      setFile(null);
      setPreview(null);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Delete image
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/gallery/${id}`);
      setImages(images.filter((img) => img._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Admin Gallery</h1>

      {/* Upload Form */}
      <form onSubmit={handleUpload} className={styles.form}>
        <input
          type="text"
          placeholder="Cutting Style Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.input}
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className={styles.inputFile}
        />

        {preview && (
          <div className={styles.previewContainer}>
            <img src={preview} alt="Preview" className={styles.previewImage} />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={styles.uploadButton}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {/* Loading Text */}
      {fetching && (
        <div className={styles.loading}>
          <motion.p
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-yellow-400 font-semibold"
          >
            Loading gallery...
          </motion.p>
        </div>
      )}

      {/* Gallery Grid */}
      <div className={styles.grid}>
        <AnimatePresence>
          {images.map((img) => (
            <motion.div
              key={img._id}
              whileHover={{ scale: 1.03 }}
              className={styles.card}
            >
              <img
                src={img.imageUrl}
                alt={img.title}
                className={styles.image}
              />
              <div className={styles.overlay}>
                <h2 className={styles.imgTitle}>{img.title}</h2>
                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(img._id)}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminGallery;
