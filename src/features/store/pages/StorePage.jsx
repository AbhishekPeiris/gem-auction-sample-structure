import { useEffect, useState } from "react";
import { getStoreItems } from "../storeService";
import StoreCard from "../components/StoreCard";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";

export default function StorePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getStoreItems();
        setItems(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  if (loading) return <Loader />;

  if (!items.length)
    return (
      <EmptyState
        title="No Store Items"
        description="There are no items available."
      />
    );

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((item) => (
        <StoreCard key={item.id} item={item} />
      ))}
    </div>
  );
}
