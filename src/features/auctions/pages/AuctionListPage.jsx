import { useEffect } from "react";
import AuctionCard from "../components/AuctionCard";
import Pagination from "../../../components/shared/Pagination";
import Loader from "../../../components/ui/Loader";
import EmptyState from "../../../components/shared/EmptyState";
import Button from "../../../components/ui/Button";
import { useAuctionStore } from "../auctionStore";
import { getAuctions } from "../auctionService";

export default function AuctionListPage() {
  const {
    auctions,
    page,
    limit,
    totalPages,
    filterType,
    filterStatus,
    loadingList,
    setFilters,
    setPage,
    setListLoading,
    setAuctions,
  } = useAuctionStore();

  useEffect(() => {
    const load = async () => {
      setListLoading(true);
      try {
        const data = await getAuctions({
          page,
          limit,
          type: filterType,
          status: filterStatus,
        });

        setAuctions({
          items: data.items || data.auctions || [],
          page: data.page || page,
          totalPages: data.totalPages || 1,
        });
      } catch (e) {
        console.error(e);
        setAuctions({ items: [], page: 1, totalPages: 1 });
      } finally {
        setListLoading(false);
      }
    };

    load();
  }, [page, limit, filterType, filterStatus]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4">
        <div>
          <h1 className="text-3xl title-font">Auctions</h1>
          <p className="text-gray-500">
            Explore live and upcoming gemstone & jewelry auctions.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filterType === null ? "primary" : "outline"}
            onClick={() => setFilters({ filterType: null })}
          >
            All
          </Button>

          <Button
            variant={filterType === "NORMAL" ? "primary" : "outline"}
            onClick={() => setFilters({ filterType: "NORMAL" })}
          >
            Normal
          </Button>

          <Button
            variant={filterType === "STREAM" ? "primary" : "outline"}
            onClick={() => setFilters({ filterType: "STREAM" })}
          >
            Stream
          </Button>
        </div>
      </div>

      {loadingList ? (
        <Loader />
      ) : auctions.length === 0 ? (
        <EmptyState
          title="No Auctions"
          description="No auctions available right now."
        />
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-6">
            {auctions.map((auction) => (
              <AuctionCard key={auction.id} auction={auction} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
