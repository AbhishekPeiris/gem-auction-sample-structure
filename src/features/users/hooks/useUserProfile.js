import { useEffect } from "react";
import { useAuthStore } from "../../auth/authStore";
import { useUserStore } from "../userStore";
import { getProfileApi } from "../../auth/authService";

export const useUserProfile = () => {
  const { token } = useAuthStore();
  const { setProfile, setLoading } = useUserStore();

  useEffect(() => {
    const load = async () => {
      if (!token) return;

      setLoading(true);
      try {
        const data = await getProfileApi(token);
        setProfile(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);
};
