import { useLocation } from "react-router-dom";
import { useMemo } from "react";
import { generateBreadcrumbs } from "../utils/helpers";

export const useBreadcrumb = () => {
    const location = useLocation();

    const breadcrumbs = useMemo(() => {
        return generateBreadcrumbs(location.pathname);
    }, [location.pathname]);

    return breadcrumbs;
};

// USAGE EXAMPLE:

// const breadcrumbs = useBreadcrumb();