import React, { useState, useEffect } from "react";
import "./Menu.css";

import nasigoreng from "../nasigoreng.jpg";
import migoreng from "../migoreng.jpg";
import esTeh from "../essteh.jpg";
import cappucino from "../capucino.jpg";
import kentang from "../kentang.webp";

export default function Menu() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [category, setCategory] = useState("Semua");
  const [products, setProducts] = useState([]);
  const [receipt, setReceipt] = useState(null); // 👉 state struk

  const productImages = {
    1: nasigoreng,
    2: migoreng,
    3: esTeh,
    4: cappucino,
    5: kentang,
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      const withImages = data.map((p) => ({
        ...p,
        image: productImages[p.id] || "",
      }));
      setProducts(withImages);
    } catch (err) {
      console.error("Gagal ambil produk:", err);
    }
  };

  const addToCart = (product) => {
    if (product.stock <= 0) return;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prev, { ...product, qty: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            setProducts((p) =>
              p.map((prod) =>
                prod.id === productId
                  ? { ...prod, stock: prod.stock + 1 }
                  : prod
              )
            );
            return { ...item, qty: item.qty - 1 };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const filteredProducts =
    category === "Semua"
      ? products
      : products.filter((p) => p.category === category);

  const handleOrder = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      });
      const data = await response.json();

      // 👉 Simpan struk
      setReceipt({
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
        date: new Date().toLocaleString(),
        message: data.message || "Pesanan berhasil!",
      });

      fetchProducts();
      setCart([]);
      setShowCart(false);
    } catch (err) {
      console.error(err);
      alert("Gagal mengirim pesanan ke server!");
    }
  };

  return (
    <div className="menu-container">
      {/* Kiri - Daftar Makanan */}
      <div className="menu-left">
        <h1 className="menu-title">Daftar Makanan</h1>

        {/* Kategori */}
        <div className="category-buttons">
          {["Semua", "Makanan", "Minuman", "Snack"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`category-btn ${
                category === cat ? "active" : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List Produk */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-img-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`product-img ${
                    product.stock === 0 ? "out-of-stock" : ""
                  }`}
                />
                {product.stock === 0 && (
                  <div className="stok-overlay">STOK HABIS</div>
                )}
              </div>

              <h3>{product.name}</h3>
              <p className="price">Rp {product.price.toLocaleString()}</p>
              <p
                className={`stock ${
                  product.stock > 5
                    ? "green"
                    : product.stock > 0
                    ? "orange"
                    : "red"
                }`}
              >
                {product.stock > 0 ? `Stok: ${product.stock}` : "Stok Habis"}
              </p>

              <button
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className={`add-btn ${product.stock === 0 ? "disabled" : ""}`}
              >
                {product.stock === 0 ? "Habis" : "Tambah ke Keranjang"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tombol Keranjang */}
      <button
        onClick={() => setShowCart(!showCart)}
        className="cart-toggle"
      >
        🛒 Keranjang ({cart.reduce((total, item) => total + item.qty, 0)})
      </button>

      {/* Sidebar Keranjang */}
      {showCart && (
        <div className="cart-sidebar">
          <div>
            <h2>Keranjang</h2>
            {cart.length === 0 ? (
              <p>Keranjang kosong</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <strong>{item.name}</strong>
                  <p>Rp {item.price.toLocaleString()}</p>
                  <div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    {item.qty}
                    <button
                      onClick={() => addToCart(item)}
                      className="qty-btn"
                      disabled={
                        products.find((p) => p.id === item.id)?.stock === 0
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <button className="order-btn" onClick={handleOrder}>
              Pesan Sekarang
            </button>
          )}
        </div>
      )}

      {/* STRUK PEMBAYARAN */}
      {receipt && (
        <div className="receipt">
          <h2>🧾 Struk Pembayaran</h2>
          <p>{receipt.date}</p>
          <ul>
            {receipt.items.map((item) => (
              <li key={item.id}>
                {item.name} x {item.qty} = Rp{" "}
                {(item.price * item.qty).toLocaleString()}
              </li>
            ))}
          </ul>
          <h3>Total: Rp {receipt.total.toLocaleString()}</h3>
          <p>{receipt.message}</p>
          <button onClick={() => setReceipt(null)} className="close-receipt">
            Tutup
          </button>
        </div>
      )}
    </div>
  );
}