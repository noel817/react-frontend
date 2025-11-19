import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./component/Navbar";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Outlet />   {/* <-- penting biar Home muncul */}
      </main>
    </div>
  );
}