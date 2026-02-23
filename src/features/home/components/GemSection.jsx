import { useEffect } from "react";
import AuctionCard from "../../auctions/components/AuctionCard";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";
import { useHomeStore } from "../homeStore";
import { getAuctions } from "../../auctions/auctionService";

export default function GemSection() {
  const { gems, loading, setGems, setLoading } = useHomeStore();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getAuctions({
          page: 1,
          limit: 6,
        });

        const gemAuctions = (data.items || []).filter(
          (a) => a.item_type === "GEM",
        );

        setGems(gemAuctions);
      } catch (e) {
        console.error(e);
        setGems([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <Loader />;

  if (!gems.length)
    return (
      <EmptyState
        title="No Gem Auctions"
        description="No gemstone auctions available."
      />
    );

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {gems.map((auction) => (
        <AuctionCard key={auction.id} auction={auction} />
      ))}
    </div>
  );
}
