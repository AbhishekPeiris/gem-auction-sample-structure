import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { USER_ROLES } from "../../utils/constants";

/**
 * RoleGuard
 * Protect UI or routes based on role
 *
 * Props:
 * - allowedRoles: array of roles
 * - children
 * - redirectTo (optional)
 */

export default function RoleGuard({
    allowedRoles = [],
    children,
    redirectTo = "/",
}) {
    const { user, isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user?.role)) {
        return <Navigate to={redirectTo} replace />;
    }

    return children;

}

// USAGE EXAMPLE:

{/* <Route
    path="/company/dashboard"
    element={
        <RoleGuard allowedRoles={[USER_ROLES.COMPANY]}>
            <CompanyDashboard />
        </RoleGuard>
    }
/> */}

{/* <RoleGuard allowedRoles={[USER_ROLES.COMPANY]}>
    <FeaturedListingPanel />
</RoleGuard> */}