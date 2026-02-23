import { useMemo, useState } from "react";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import Modal from "../../../components/ui/Modal";
import { formatCurrency } from "../../../utils/helpers";
import { useAuth } from "../../../hooks/useAuth";
import { placeBidApi } from "../auctionService";
import { useAuctionStore } from "../auctionStore";

export default function BidPanel({ auction }) {
  const { isAuthenticated, token } = useAuth();
  const addBid = useAuctionStore((s) => s.addBid);

  const currentBid = useMemo(
    () => Number(auction?.current_bid || 0),
    [auction],
  );
  const minIncrement = useMemo(
    () => Number(auction?.min_increment || 1000),
    [auction],
  );

  const suggested = useMemo(
    () => currentBid + minIncrement,
    [currentBid, minIncrement],
  );
  const [amount, setAmount] = useState(suggested);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const [openConfirm, setOpenConfirm] = useState(false);

  const ended = useMemo(() => {
    const end = new Date(auction?.end_time).getTime();
    return Date.now() >= end;
  }, [auction]);

  const handlePlaceBid = async () => {
    setErr(null);

    if (!isAuthenticated) {
      setErr("Please login to place a bid.");
      return;
    }

    const num = Number(amount);
    if (!num || Number.isNaN(num)) {
      setErr("Enter a valid bid amount.");
      return;
    }

    if (num < suggested) {
      setErr(`Minimum bid is ${formatCurrency(suggested)}.`);
      return;
    }

    if (ended) {
      setErr("Auction has ended.");
      return;
    }

    setLoading(true);
    try {
      const res = await placeBidApi({
        auctionId: auction.id,
        amount: num,
        token,
      });

      // Optimistic update: push bid to store immediately
      addBid(res.bid || { amount: num, created_at: new Date().toISOString() });

      setOpenConfirm(true);
      setAmount(num + minIncrement);
    } catch (e) {
      setErr(e.message || "Failed to place bid");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Place a Bid</h3>
          <p className="text-sm text-gray-500">
            Minimum increment: {formatCurrency(minIncrement)}
          </p>
        </div>
        <Badge variant={ended ? "danger" : "success"}>
          {ended ? "Ended" : "Active"}
        </Badge>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Current Bid</span>
        <span className="text-xl font-semibold">
          {formatCurrency(currentBid)}
        </span>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-gray-600">Your Bid</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
          placeholder={String(suggested)}
          disabled={ended}
        />
        <p className="text-xs text-gray-500">
          Suggested bid: {formatCurrency(suggested)}
        </p>
      </div>

      {err && <p className="text-sm text-red-600">{err}</p>}

      <Button
        className="w-full"
        loading={loading}
        disabled={ended}
        onClick={handlePlaceBid}
      >
        Place Bid
      </Button>

      <Modal
        isOpen={openConfirm}
        onClose={() => setOpenConfirm(false)}
        title="Bid Submitted"
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            Your bid has been submitted successfully.
          </p>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setOpenConfirm(false)}
          >
            Close
          </Button>
        </div>
      </Modal>
    </div>
  );
}
