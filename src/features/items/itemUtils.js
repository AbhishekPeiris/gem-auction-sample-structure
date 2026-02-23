// ===============================
// Format Carat Weight
// ===============================
export const formatCarat = (value) => {
    if (!value) return "";
    return `${value} ct`;
};

// ===============================
// Format Metal Type
// ===============================
export const formatMetal = (metal) => {
    if (!metal) return "";
    return metal.toUpperCase();
};

// ===============================
// Generate Item Subtitle
// ===============================
export const generateSubtitle = (item) => {
    if (item.type === "GEM") {
        return `${item.origin} • ${formatCarat(item.carat)}`;
    }

    if (item.type === "JEWELRY") {
        return `${formatMetal(item.metal)} • ${item.weight}g`;
    }

    return "";
};