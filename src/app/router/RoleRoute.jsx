import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../features/auth/authStore";

export default function RoleRoute({ allowedRole, children }) {
  const { user } = useAuthStore();

  if (!user || user.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
