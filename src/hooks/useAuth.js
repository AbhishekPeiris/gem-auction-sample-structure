import { useAuthStore } from "../store/rootStore";

export const useAuth = () => {
    const user = useAuthStore((state) => state.user);
    const token = useAuthStore((state) => state.token);
    const login = useAuthStore((state) => state.login);
    const logout = useAuthStore((state) => state.logout);
    const updateUser = useAuthStore((state) => state.updateUser);

    return {
        user,
        token,
        login,
        logout,
        updateUser,
        isAuthenticated: !!token,
    };
};