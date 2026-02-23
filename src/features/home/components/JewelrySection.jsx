import { useEffect } from "react";
import AuctionCard from "../../auctions/components/AuctionCard";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";
import { useHomeStore } from "../homeStore";
import { getAuctions } from "../../auctions/auctionService";

export default function JewelrySection() {
  const { jewelry, loading, setJewelry, setLoading } = useHomeStore();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getAuctions({
          page: 1,
          limit: 6,
        });

        const jewelryAuctions = (data.items || []).filter(
          (a) => a.item_type === "JEWELRY",
        );

        setJewelry(jewelryAuctions);
      } catch (e) {
        console.error(e);
        setJewelry([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <Loader />;

  if (!jewelry.length)
    return (
      <EmptyState
        title="No Jewelry Auctions"
        description="No jewelry auctions available."
      />
    );

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {jewelry.map((auction) => (
        <AuctionCard key={auction.id} auction={auction} />
      ))}
    </div>
  );
}
