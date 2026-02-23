import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Pagination from "../../../components/shared/Pagination";
import EmptyState from "../../../components/shared/EmptyState";
import Loader from "../../../components/ui/Loader";
import Button from "../../../components/ui/Button";
import { useFixedStore } from "../fixedStore";
import { getFixedProducts } from "../fixedService";

export default function ProductListPage() {
  const {
    products,
    page,
    limit,
    totalPages,
    filterType,
    loadingList,
    setFilterType,
    setPage,
    setListLoading,
    setProducts,
  } = useFixedStore();

  useEffect(() => {
    const load = async () => {
      setListLoading(true);
      try {
        const data = await getFixedProducts({ page, limit, type: filterType });
        // Expecting backend returns: { items, page, totalPages }
        setProducts({
          items: data.items || data.products || [],
          page: data.page || page,
          totalPages: data.totalPages || 1,
        });
      } catch (e) {
        console.error(e);
        setProducts({ items: [], page: 1, totalPages: 1 });
      } finally {
        setListLoading(false);
      }
    };

    load();
  }, [page, limit, filterType, setListLoading, setProducts]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-3xl title-font">Fixed Price Items</h1>
          <p className="text-gray-500">Buy gemstones and jewelry instantly.</p>
        </div>

        <div className="flex gap-2">
          <Button
            variant={filterType === null ? "primary" : "outline"}
            onClick={() => setFilterType(null)}
          >
            All
          </Button>
          <Button
            variant={filterType === "GEM" ? "primary" : "outline"}
            onClick={() => setFilterType("GEM")}
          >
            Gemstones
          </Button>
          <Button
            variant={filterType === "JEWELRY" ? "primary" : "outline"}
            onClick={() => setFilterType("JEWELRY")}
          >
            Jewelry
          </Button>
        </div>
      </div>

      {loadingList ? (
        <Loader />
      ) : products.length === 0 ? (
        <EmptyState
          title="No Products"
          description="No fixed price items are available right now."
        />
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(p) => setPage(p)}
          />
        </>
      )}
    </div>
  );
}
