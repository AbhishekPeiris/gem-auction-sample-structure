import { useState } from "react";

export default function Tabs({ tabs = [], defaultTab, onChange }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.value);

  const handleChange = (value) => {
    setActiveTab(value);
    if (onChange) onChange(value);
  };

  return (
    <div>
      <div className="flex border-b space-x-4">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => handleChange(tab.value)}
            className={`pb-2 px-4 ${
              activeTab === tab.value
                ? "border-b-2 border-blue-600 text-blue-600 font-medium"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tabs.find((t) => t.value === activeTab)?.content}
      </div>
    </div>
  );
}


// USAGE EXAMPLE:

{/* <Tabs
    tabs={[
        { label: "Gemstones", value: "gems", content: <GemSection /> },
        { label: "Jewelry", value: "jewelry", content: <JewelrySection /> },
        { label: "Store", value: "store", content: <StoreSection /> },
    ]}
/> */}