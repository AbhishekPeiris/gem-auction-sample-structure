import { useEffect } from "react";
import { useAuthStore } from "../../features/auth/authStore";
import { getProfileApi } from "../../features/auth/authService";

export default function AuthProvider({ children }) {
  const { token, login, logout } = useAuthStore();

  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) return;

      try {
        const profile = await getProfileApi(token);
        login(profile, token); // refresh user
      } catch (error) {
        console.error("Auth validation failed:", error);
        logout();
      }
    };

    initializeAuth();
  }, [token]);

  return children;
}
