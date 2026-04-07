import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import logo from "../../assets/logo.jpg";
import { FiEye, FiEyeOff, FiLogIn } from "react-icons/fi";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);

      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top, #111 0%, #050505 60%, #000 100%)",
        color: "white",
        padding: "20px",
        fontFamily: "system-ui",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "380px",
          background: "rgba(15,15,15,0.9)",
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center" }}>
          <img
            src={logo}
            alt="Ras Nati Barber Shop"
            style={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: "10px",
              border: "3px solid #facc15",
            }}
          />

          <h2
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: "600",
              letterSpacing: "0.5px",
            }}
          >
            Ras Nati Admin
          </h2>

          <p
            style={{
              fontSize: "13px",
              opacity: 0.6,
              marginTop: "4px",
            }}
          >
            Barber Shop Management
          </p>
        </div>

        {error && (
          <div
            style={{
              background: "#2b0000",
              color: "#ff6b6b",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
              fontSize: "13px",
            }}
          >
            {error}
          </div>
        )}

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #1f1f1f",
            background: "#0f0f0f",
            color: "white",
            fontSize: "14px",
            outline: "none",
          }}
        />

        {/* Password */}
        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #1f1f1f",
              background: "#0f0f0f",
              color: "white",
              fontSize: "14px",
              outline: "none",
            }}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              opacity: 0.6,
            }}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: "10px",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#facc15",
            color: "#000",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.2s ease",
          }}
        >
          {loading ? (
            "Signing in..."
          ) : (
            <>
              <FiLogIn />
              Login
            </>
          )}
        </button>

        {/* Footer */}
        <p
          style={{
            textAlign: "center",
            fontSize: "12px",
            opacity: 0.5,
            marginTop: "10px",
          }}
        >
          Ras Nati Barber Shop Admin Panel
        </p>
      </form>
    </div>
  );
};

export default Login;
