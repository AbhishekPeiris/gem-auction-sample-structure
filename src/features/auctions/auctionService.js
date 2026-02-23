import { API_BASE_URL } from "../../utils/constants";

/**
 * Assumed endpoints (adjust if needed):
 * GET  /auctions?page=&limit=&type=&status=
 * GET  /auctions/:id
 * POST /auctions/:id/bids
 */

export const getAuctions = async ({
  page = 1,
  limit = 12,
  type, // "NORMAL" | "STREAM" optional
  status, // "LIVE" | "UPCOMING" | "ENDED" optional
} = {}) => {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(limit));
  if (type) params.set("type", type);
  if (status) params.set("status", status);

  const res = await fetch(`${API_BASE_URL}/auctions?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch auctions");
  return res.json();
};

export const getAuctionById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/auctions/${id}`);
  if (!res.ok) throw new Error("Failed to fetch auction");
  return res.json();
};

export const placeBidApi = async ({ auctionId, amount, token }) => {
  const res = await fetch(`${API_BASE_URL}/auctions/${auctionId}/bids`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ amount }),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || "Failed to place bid");
  }

  return res.json();
};
