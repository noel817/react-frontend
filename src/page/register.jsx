import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// Import gambar (pastikan path-nya sesuai folder kamu)
import migoreng from "../migoreng.jpg";
import nasigoreng from "../nasigoreng.jpg";
import steak from "../steak.webp";
import esTeh from "../essteh.jpg";
import spagethi from "../spagethi.jpg";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // fallback jika .env tidak terbaca
  const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Semua field wajib diisi!");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include", // penting kalau nanti pakai Sanctum
        body: JSON.stringify({ name, email, password }),
      });

      // coba parse JSON responsenya
      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error("Response bukan JSON. Cek backend Laravel kamu.");
      }

      if (res.ok) {
        alert("Registrasi berhasil! Silakan login.");
        navigate("/login");
      } else {
        alert(data.message || "Registrasi gagal. Coba lagi!");
        console.warn("Error dari backend:", data);
      }
    } catch (err) {
      console.error("Kesalahan koneksi:", err);
      alert("Gagal terhubung ke server backend. Pastikan Laravel nyala di port 8000.");
    }
  };

  return (
    <div style={styles.page}>
      {/* Floating food images */}
      <img src={migoreng} alt="migoreng" style={{ ...styles.food, ...styles.small, top: "10%", left: "15%", animationDelay: "0s" }} />
      <img src={nasigoreng} alt="nasigoreng" style={{ ...styles.food, ...styles.medium, top: "70%", left: "10%", animationDelay: "2s" }} />
      <img src={steak} alt="steak" style={{ ...styles.food, ...styles.large, top: "20%", right: "12%", animationDelay: "4s" }} />
      <img src={esTeh} alt="esTeh" style={{ ...styles.food, ...styles.small, bottom: "15%", right: "25%", animationDelay: "6s" }} />
      <img src={spagethi} alt="spagethi" style={{ ...styles.food, ...styles.medium, top: "50%", right: "5%", animationDelay: "8s" }} />

      {/* Register Card */}
      <div style={styles.card}>
        <h2 style={{ marginBottom: "20px", color: "#333" }}>Daftar Akun</h2>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Nama Lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          /><br />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          /><br />

          <button type="submit" style={styles.button}>Register</button>
        </form>

        <p style={{ marginTop: "20px" }}>
          Sudah punya akun?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes floatxy {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(50px, -30px) rotate(10deg); }
          50% { transform: translate(-40px, 40px) rotate(-10deg); }
          75% { transform: translate(30px, 60px) rotate(5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
}

/* Inline Styles */
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    position: "relative",
    overflow: "hidden",
  },
  card: {
    background: "#f8f8ff",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    width: "340px",
    textAlign: "center",
    zIndex: 2,
    animation: "fadeIn 1.2s ease-in-out",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "linear-gradient(45deg, #ff9966, #ff5e62)",
    border: "none",
    color: "white",
    fontWeight: "bold",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  link: {
    color: "#2575fc",
    fontWeight: "bold",
    textDecoration: "none",
  },
  food: {
    position: "absolute",
    borderRadius: "15px",
    opacity: 0.85,
    zIndex: 1,
    animation: "floatxy 15s infinite ease-in-out",
  },
  small: { width: "80px", height: "80px" },
  medium: { width: "120px", height: "120px" },
  large: { width: "160px", height: "160px" },
};
