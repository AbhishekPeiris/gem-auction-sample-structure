import { API_BASE_URL } from "../../utils/constants";

/**
 * Expected backend:
 * POST /auth/register
 * POST /auth/login
 * GET  /auth/me
 */

export const registerApi = async (payload) => {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Registration failed");
  return res.json();
};

export const loginApi = async (payload) => {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
};

export const getProfileApi = async (token) => {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
};
