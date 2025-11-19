import React, { useState, useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";

// 🔹 Import gambar lokal
import nasigoreng from "../nasigoreng.jpg";
import migoreng from "../migoreng.jpg";
import spagethi from "../spagethi.jpg";
import capucino from "../capucino.jpg";
import esjeruk from "../esjeruk.webp";
import essteh from "../essteh.jpg";
import steak from "../steak.webp";
import kentang from "../kentang.webp";
import supiga from "../supiga.jpg";
import aires from "../aires.webp";

export default function Home() {
  const [filter, setFilter] = useState("Semua");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [stocks, setStocks] = useState({});

  // 🔹 Fetch stok dari backend
  const fetchStockData = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/products");
      const data = await res.json();

      const stockMap = {};
      data.forEach((item) => {
        stockMap[item.name] = item.stock; // kolom "name" di tabel produk
      });
      setStocks(stockMap);
    } catch (err) {
      console.error("Gagal mengambil stok:", err);
    }
  };

  useEffect(() => {
    fetchStockData();
  }, []);

  // 🔹 Daftar produk lokal (dengan gambar)
  const products = [
    { id: 1, nama: "Nasi Goreng", kategori: "Makanan", harga: 15000, gambar: nasigoreng },
    { id: 2, nama: "Mie Goreng", kategori: "Makanan", harga: 12000, gambar: migoreng },
    { id: 3, nama: "Spaghetti", kategori: "Makanan", harga: 18000, gambar: spagethi },
    { id: 4, nama: "Steak", kategori: "Makanan", harga: 30000, gambar: steak },
    { id: 5, nama: "Sup Iga", kategori: "Makanan", harga: 25000, gambar: supiga },
    { id: 6, nama: "Kentang Goreng", kategori: "Snack", harga: 10000, gambar: kentang },
    { id: 7, nama: "Air Mineral", kategori: "Minuman", harga: 5000, gambar: aires },
    { id: 8, nama: "Cappuccino", kategori: "Minuman", harga: 12000, gambar: capucino },
    { id: 9, nama: "Es Jeruk", kategori: "Minuman", harga: 8000, gambar: esjeruk },
    { id: 10, nama: "Es Teh", kategori: "Minuman", harga: 6000, gambar: essteh },
  ];

  // 🔹 Filter produk berdasarkan kategori
  const filteredProducts =
    filter === "Semua" ? products : products.filter((item) => item.kategori === filter);

  // 🔹 Tambah produk ke keranjang
  const addToCart = async (product) => {
    if (stocks[product.nama] <= 0) {
      alert("Stok produk habis!");
      return;
    }

    // Kurangi stok di backend langsung (beli satu)
    try {
      const res = await fetch("http://localhost:8000/api/buy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: product.id }), // id backend
      });

      const data = await res.json();
      if (res.ok) {
        setCart((prev) => {
          const exist = prev.find((item) => item.id === product.id);
          if (exist) {
            return prev.map((item) =>
              item.id === product.id ? { ...item, jumlah: item.jumlah + 1 } : item
            );
          } else {
            return [...prev, { ...product, jumlah: 1 }];
          }
        });
        fetchStockData(); // refresh stok langsung
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Gagal melakukan pembelian:", error);
    }
  };

  // 🔹 Hapus item dari keranjang
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🔹 Checkout semua
  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong!");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.harga * item.jumlah, 0);
    alert(`Terima kasih! Total pembayaran Anda: Rp ${total.toLocaleString()}`);

    setCart([]);
    setShowCart(false);
    fetchStockData();
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", background: "#f2f2f2", minHeight: "100vh" }}>
      <h1 style={{ color: "#333", marginBottom: "20px" }}>Daftar Produk</h1>

      {/* Filter */}
      <div style={{ marginBottom: "30px" }}>
        {["Semua", "Makanan", "Minuman", "Snack"].map((kategori) => (
          <button
            key={kategori}
            onClick={() => setFilter(kategori)}
            style={{
              margin: "0 6px",
              padding: "8px 14px",
              borderRadius: "8px",
              border: "none",
              fontWeight: "bold",
              background: filter === kategori ? "#b87333" : "#ddd",
              color: filter === kategori ? "white" : "#333",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {kategori}
          </button>
        ))}
      </div>

      {/* Keranjang Icon */}
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "#b87333",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        }}
        onClick={() => setShowCart(true)}
      >
        <FaShoppingCart color="white" size={24} />
        {cart.length > 0 && (
          <span
            style={{
              position: "absolute",
              top: "0",
              right: "0",
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "12px",
            }}
          >
            {cart.length}
          </span>
        )}
      </div>

      {/* Daftar Produk */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          padding: "0 40px",
        }}
      >
        {filteredProducts.map((item) => {
          const stok = stocks[item.nama] ?? 0;
          const soldOut = stok <= 0;

          return (
            <div
              key={item.id}
              style={{
                background: "white",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {soldOut && (
                <div
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "red",
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    fontSize: "12px",
                  }}
                >
                  Sold Out
                </div>
              )}

              <img
                src={item.gambar}
                alt={item.nama}
                style={{ width: "100%", height: "160px", objectFit: "cover" }}
              />
              <div style={{ padding: "15px" }}>
                <h3 style={{ margin: "8px 0", color: "#333" }}>{item.nama}</h3>
                <p style={{ color: "#888", marginBottom: "8px" }}>{item.kategori}</p>
                <p style={{ fontWeight: "bold", color: "#b87333" }}>
                  Rp {item.harga.toLocaleString()}
                </p>
                <p style={{ color: "#333", fontSize: "14px" }}>
                  Stok tersedia: <b>{stok}</b>
                </p>
                <button
                  onClick={() => addToCart(item)}
                  disabled={soldOut}
                  style={{
                    marginTop: "10px",
                    padding: "8px 12px",
                    border: "none",
                    borderRadius: "6px",
                    background: soldOut ? "#ccc" : "#b87333",
                    color: "white",
                    cursor: soldOut ? "not-allowed" : "pointer",
                    transition: "0.3s",
                    fontWeight: "bold",
                  }}
                >
                  {soldOut ? "Tidak Tersedia" : "Tambah ke Keranjang"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide Cart */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: showCart ? 0 : "-400px",
          width: "350px",
          height: "100vh",
          background: "#fff",
          boxShadow: "-2px 0 8px rgba(0,0,0,0.2)",
          transition: "right 0.4s ease-in-out",
          zIndex: 999,
          padding: "20px",
          overflowY: "auto",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#b87333" }}>Keranjang Belanja</h2>

        {cart.length === 0 ? (
          <p style={{ color: "#888" }}>Keranjang masih kosong</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "15px",
              }}
            >
              <img
                src={item.gambar}
                alt={item.nama}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />
              <div style={{ textAlign: "left", flex: 1, marginLeft: "10px" }}>
                <h4 style={{ margin: 0, fontSize: "14px" }}>{item.nama}</h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#777" }}>
                  Rp {item.harga.toLocaleString()} × {item.jumlah}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  border: "none",
                  background: "red",
                  color: "white",
                  borderRadius: "5px",
                  padding: "4px 8px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>
          ))
        )}

        <hr />
        {cart.length > 0 && (
          <>
            <h3 style={{ color: "#333" }}>
              Total: Rp{" "}
              {cart.reduce((sum, item) => sum + item.harga * item.jumlah, 0).toLocaleString()}
            </h3>
            <button
              onClick={handleCheckout}
              style={{
                marginTop: "15px",
                padding: "10px 14px",
                background: "#b87333",
                color: "white",
                border: "none",
                borderRadius: "8px",
                width: "100%",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Beli
            </button>
          </>
        )}
        <button
          onClick={() => setShowCart(false)}
          style={{
            marginTop: "20px",
            padding: "8px 12px",
            background: "#ddd",
            color: "#333",
            border: "none",
            borderRadius: "6px",
            width: "100%",
            cursor: "pointer",
          }}
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
