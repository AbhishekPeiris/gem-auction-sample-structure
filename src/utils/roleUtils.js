import { USER_ROLES } from "./constants";

// Check if user is Company
export const isCompany = (user) => {
    return user?.role === USER_ROLES.COMPANY;
};

// Check if user is Individual
export const isIndividual = (user) => {
    return user?.role === USER_ROLES.INDIVIDUAL;
};

// Role-based feature visibility
export const canAccessCompanyFeature = (user) => {
    return isCompany(user);
};

// Example: Featured listing access
export const canCreateFeaturedAuction = (user) => {
    return isCompany(user);
};