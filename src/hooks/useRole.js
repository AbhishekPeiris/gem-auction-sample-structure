import { useAuth } from "./useAuth";
import { USER_ROLES } from "../utils/constants";

export const useRole = () => {
    const { user } = useAuth();

    const isCompany = user?.role === USER_ROLES.COMPANY;
    const isIndividual = user?.role === USER_ROLES.INDIVIDUAL;

    const hasRole = (role) => user?.role === role;

    return {
        role: user?.role,
        isCompany,
        isIndividual,
        hasRole,
    };
};

// USAGE EXAMPLE:

// const { isCompany } = useRole();
// { isCompany && <CompanySpecialFeature /> }