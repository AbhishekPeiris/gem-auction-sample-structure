import { Link } from "react-router-dom";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import { formatCurrency } from "../../../utils/helpers";

export default function AuctionCard({ auction }) {
  const isStream = auction.type === "STREAM";
  const isLive = auction.status === "LIVE";

  return (
    <div className="card space-y-3">
      <div className="rounded-lg overflow-hidden bg-gray-100">
        <img
          src={auction.thumbnail || auction.images?.[0]}
          alt={auction.title}
          className="w-full h-56 object-cover"
        />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold line-clamp-1">{auction.title}</h3>
          <p className="text-sm text-gray-500 line-clamp-1">
            {auction.item_type === "JEWELRY" ? "Jewelry" : "Gemstone"}
          </p>
        </div>

        <div className="flex gap-2">
          <Badge variant={isStream ? "warning" : "default"}>
            {isStream ? "STREAM" : "NORMAL"}
          </Badge>
          <Badge variant={isLive ? "danger" : "default"}>
            {isLive ? "LIVE" : auction.status}
          </Badge>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Current Bid</span>
        <span className="text-lg font-semibold">
          {formatCurrency(auction.current_bid || auction.start_price || 0)}
        </span>
      </div>

      <Link
        to={
          isStream
            ? `/auctions/stream/${auction.id}`
            : `/auctions/${auction.id}`
        }
      >
        <Button variant="outline" className="w-full">
          View Auction
        </Button>
      </Link>
    </div>
  );
}
