import { formatCurrency } from "../../../utils/helpers";

export default function BidHistory({ bids = [] }) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Bid History</h3>

      {bids.length === 0 ? (
        <p className="text-sm text-gray-500">No bids yet.</p>
      ) : (
        <div className="space-y-2 max-h-72 overflow-auto">
          {bids.map((b, idx) => (
            <div
              key={b.id || `${b.user_id || "u"}-${idx}`}
              className="flex items-center justify-between border-b pb-2 last:border-b-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium line-clamp-1">
                  {b.user_name || b.bidderName || "Bidder"}
                </p>
                <p className="text-xs text-gray-500">
                  {b.created_at ? new Date(b.created_at).toLocaleString() : ""}
                </p>
              </div>

              <p className="text-sm font-semibold">
                {formatCurrency(b.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
