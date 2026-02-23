import TabsSection from "../components/TabsSection";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
        <h1 className="text-4xl md:text-5xl title-font mb-4">
          Discover Rare Gems & Jewelry
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore live auctions, stream bidding events, and fixed price gemstone
          collections from trusted sellers.
        </p>
      </section>

      {/* Tabs */}
      <TabsSection />
    </div>
  );
}
