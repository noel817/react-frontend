CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS foods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  price INT,
  stock INT
);

-- contoh data awal
INSERT INTO foods (name, price, stock) VALUES
('Nasi Goreng', 20000, 10),
('Mie Goreng', 18000, 8),
('Es Teh', 5000, 20)
ON CONFLICT DO NOTHING;