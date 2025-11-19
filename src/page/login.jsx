import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth"; // import fungsi login dari API

import nasigoreng from "../nasigoreng.jpg";
import migoreng from "../migoreng.jpg";
import esTeh from "../essteh.jpg";

export default function Login() {
  const [email, setEmail] = useState(""); // ubah ke email
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Pindahkan useEffect ke dalam komponen
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/home");
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }); // pakai email
      console.log("Login success:", res.data);
      alert("Login berhasil!");
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Login gagal, periksa email atau password!");
    }
  };

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
      }}
    >
      {/* Gambar */}
      <img
        src={nasigoreng}
        alt="Nasi Goreng"
        style={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: "100px",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <img
        src={migoreng}
        alt="Mie Goreng"
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: "100px",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <img
        src={esTeh}
        alt="Es Teh"
        style={{
          position: "absolute",
          top: "30%",
          right: "20%",
          width: "80px",
          animation: "float 7s ease-in-out infinite",
        }}
      />

      {/* Form */}
      <form
        onSubmit={handleLogin}
        style={{
          zIndex: 10,
          background: "rgba(255, 255, 255, 0.9)",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          width: "300px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#333" }}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => navigate("/register")}
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #667eea",
            borderRadius: "5px",
            background: "white",
            color: "#667eea",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Daftar Akun Baru
        </button>
      </form>

      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </div>
  );
}
