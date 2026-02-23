// ===============================
// Currency Formatter
// ===============================
export const formatCurrency = (amount, currency = "USD") => {
    if (!amount && amount !== 0) return "";

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
    }).format(amount);
};

// ===============================
// Format Date
// ===============================
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
};

// ===============================
// Format Time
// ===============================
export const formatTime = (date) => {
    return new Date(date).toLocaleTimeString();
};

// ===============================
// Capitalize First Letter
// ===============================
export const capitalize = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
};

// ===============================
// Generate Breadcrumbs from Path
// ===============================
export const generateBreadcrumbs = (pathname) => {
    const paths = pathname.split("/").filter(Boolean);

    return paths.map((path, index) => {
        return {
            name: capitalize(path.replace("-", " ")),
            path: "/" + paths.slice(0, index + 1).join("/"),
        };
    });
};

// ===============================
// Debounce Function (Search optimization)
// ===============================
export const debounce = (func, delay = 300) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
    };
};

// ===============================
// Slug Generator (For SEO URLs)
// ===============================
export const generateSlug = (text) => {
    return text
        .toLowerCase()
        .replace(/ /g, "-")
        .replace(/[^\w-]+/g, "");
};