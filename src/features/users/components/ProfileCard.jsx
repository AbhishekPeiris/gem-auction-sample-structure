import Badge from "../../../components/ui/Badge";
import { useAuthStore } from "../../auth/authStore";

export default function ProfileCard() {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div className="card space-y-3">
      <h2 className="text-xl font-semibold">{user.name}</h2>

      <p className="text-gray-500">{user.email}</p>

      <Badge variant="info">{user.role}</Badge>
    </div>
  );
}
