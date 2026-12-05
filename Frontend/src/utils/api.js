// const BASE_URL = "https://floralai.onrender.com/api";
const BASE_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000/api"
    : import.meta.env.VITE_API_URL || "https://floralai.onrender.com/api";

export const authFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      ...(token && { Authorization: `Bearer ${token}` }), // only if token exists
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.msg || data.message || "Request failed");
  }

  return data;
};
