import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import App from "../App";
import Home from "../page/home";
import About from "../page/about";
import Produk from "../page/produk";
import Login from "../page/login";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Navigate to="home" />} />
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="produk" element={<Produk />} />
        <Route path="login" element={<Login />} />
      </Route>
    </Routes>
  );
}