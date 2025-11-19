import React, { useState } from "react";

function Button() {
  return (
    <button
      style={{
        padding: "5px 10px",
        color: "white",
        backgroundColor: "black",
        border: "2px solid white",
        margin: "0.5rem"
      }}
    >
      masih proses
    </button>
  );
}

function ButtonProps({ nama, color, onClick }) {
  return (
    <button
      style={{
        padding: "5px 10px",
        color,
        border: `2px solid ${color}`,
        margin: "0.5rem"
      }}
      onClick={onClick}
    >
      {nama}
    </button>
  );
}

export default function Home() {
  const [nama] = useState("Noel");
  const [jabatan] = useState("Murid");
  const [usia] = useState(15);

  const onClickTombolQue = () => {
    alert("TombolQue clicked!");
  };

  const onClickTest = () => {
    alert("Test button clicked!");
  };

  return (
    <div>
      <h2>Selamat Datang di Halaman Home</h2>

      <h1>Hello {nama}</h1>
      <p>Jabatan: {jabatan}</p>
      <p>Usia: {usia}</p>

      <Button />
      <ButtonProps nama="TombolQue" color="green" onClick={onClickTombolQue} />
      <ButtonProps nama="Test" color="red" onClick={onClickTest} />

      <p>This is my first app</p>
      <a
        className="App-link"
        href="https://reactjs.org"
        target="_blank"
        rel="noopener noreferrer"
      >
        Learn React
      </a>
    </div>
  );
}