import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";
import AuctionTimer from "../components/AuctionTimer";
import StreamPlayer from "../components/StreamPlayer";
import BidPanel from "../components/BidPanel";
import BidHistory from "../components/BidHistory";
import { useAuctionStore } from "../auctionStore";
import { getAuctionById } from "../auctionService";
import { useWebSocket } from "../../../hooks/useWebSocket";
import { formatCurrency } from "../../../utils/helpers";

export default function StreamAuctionPage() {
  const { id } = useParams();

  const {
    auction,
    bids,
    loadingDetail,
    setDetailLoading,
    setAuction,
    clearAuction,
  } = useAuctionStore();

  useWebSocket(id);

  useEffect(() => {
    const load = async () => {
      setDetailLoading(true);
      try {
        const data = await getAuctionById(id);
        setAuction(data);
      } catch (e) {
        console.error(e);
        setAuction(null);
      } finally {
        setDetailLoading(false);
      }
    };

    load();
    return () => clearAuction();
  }, [id]);

  if (loadingDetail) return <Loader />;

  if (!auction)
    return (
      <EmptyState
        title="Stream Auction Not Found"
        description="This stream auction is unavailable."
      />
    );

  return (
    <div className="space-y-8">
      <h1 className="text-3xl title-font">{auction.title}</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          <StreamPlayer
            streamUrl={auction.stream_url}
            status={auction.status}
          />

          <AuctionTimer endTime={auction.end_time} />

          <div className="card">
            <p className="text-xl font-semibold">
              Current Bid: {formatCurrency(auction.current_bid)}
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <BidPanel auction={auction} />
          <BidHistory bids={bids} />
        </div>
      </div>
    </div>
  );
}
