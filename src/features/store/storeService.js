import { API_BASE_URL } from "../../utils/constants";

export const getStoreItems = async () => {
    const res = await fetch(`${API_BASE_URL}/store`);
    return res.json();
};

export const getStoreItemById = async (id) => {
    const res = await fetch(`${API_BASE_URL}/store/${id}`);
    return res.json();
};