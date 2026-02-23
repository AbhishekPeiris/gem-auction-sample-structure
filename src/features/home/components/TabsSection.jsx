import Tabs from "../../../components/ui/Tabs";
import GemSection from "./GemSection";
import JewelrySection from "./JewelrySection";
import StoreSection from "./StoreSection";
import { useHomeStore } from "../homeStore";

export default function TabsSection() {
  const { activeTab, setActiveTab } = useHomeStore();

  return (
    <Tabs
      defaultTab={activeTab}
      onChange={(value) => setActiveTab(value)}
      tabs={[
        {
          label: "Gemstones",
          value: "GEMSTONES",
          content: <GemSection />,
        },
        {
          label: "Jewelry",
          value: "JEWELRY",
          content: <JewelrySection />,
        },
        {
          label: "Store",
          value: "STORE",
          content: <StoreSection />,
        },
      ]}
    />
  );
}
