import { useEffect } from "react";
import StoreCard from "../../store/components/StoreCard";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";
import { useHomeStore } from "../homeStore";
import { getStoreItems } from "../../store/storeService";

export default function StoreSection() {
  const { storeItems, loading, setStoreItems, setLoading } = useHomeStore();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getStoreItems();
        setStoreItems(data || []);
      } catch (e) {
        console.error(e);
        setStoreItems([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <Loader />;

  if (!storeItems.length)
    return (
      <EmptyState
        title="No Store Items"
        description="No items available in store."
      />
    );

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {storeItems.map((item) => (
        <StoreCard key={item.id} item={item} />
      ))}
    </div>
  );
}
