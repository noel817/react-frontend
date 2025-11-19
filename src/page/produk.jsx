import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/products").then(res => {
      setProducts(res.data);
    });
  }, []);

  const buyProduct = async (id) => {
    await axios.post("http://127.0.0.1:8000/api/order", {
      product_id: id,
      quantity: 1
    });
    alert("Berhasil beli!");
    setProducts(products.map(p => 
      p.id === id ? { ...p, stock: p.stock - 1 } : p
    ));
  };

  return (
    <div>
      <h1>Daftar Produk</h1>
      {products.map(p => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>Harga: Rp{p.price}</p>
          <p>Stok: {p.stock}</p>
          <button onClick={() => buyProduct(p.id)}>Beli</button>
        </div>
      ))}
    </div>
  );
}
