import { API_BASE_URL } from "../../utils/constants";

/**
 * Expected backend endpoints (adjust paths if yours differ):
 * GET  /fixed-products?page=&limit=&type=
 * GET  /fixed-products/:id
 * POST /fixed-products/:id/purchase
 */

export const getFixedProducts = async ({
  page = 1,
  limit = 12,
  type, // "GEM" | "JEWELRY" optional
} = {}) => {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(limit));
  if (type) params.set("type", type);

  const res = await fetch(
    `${API_BASE_URL}/fixed-products?${params.toString()}`,
  );
  if (!res.ok) throw new Error("Failed to fetch fixed products");
  return res.json();
};

export const getFixedProductById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/fixed-products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch fixed product");
  return res.json();
};

export const purchaseFixedProduct = async ({
  productId,
  quantity = 1,
  shippingAddress,
  token,
}) => {
  const res = await fetch(
    `${API_BASE_URL}/fixed-products/${productId}/purchase`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        quantity,
        shippingAddress,
      }),
    },
  );

  if (!res.ok) throw new Error("Purchase failed");
  return res.json();
};
