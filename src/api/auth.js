import api from "./axios";

// Register user
export async function register(data) {
  return api.post("/api/register", data);
}

// Login user
export async function login(data) {
  // Pastikan csrf-cookie diambil dulu
  await api.get("/sanctum/csrf-cookie");
  return api.post("/api/login", data);
}

// Logout user (dengan token)
export async function logout(token) {
  return api.post(
    "/api/logout",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}
