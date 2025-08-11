import React, { useState } from "react";
import DumbListTab from "./components/DumbListTab";
import SmartListTab from "./components/SmartListTab";
import InfiniteScrollListTab from "./components/InfiniteScrollListTab";

const tabs = [
  { name: "Dumb List", component: DumbListTab },
  { name: "Smart List", component: SmartListTab },
  { name: "Infinite Scroll List", component: InfiniteScrollListTab },
];

function App() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-8">
        <div className="flex border-b border-gray-200 mb-6">
          {tabs.map((tab, index) => (
            <button
              key={tab.name}
              className={`px-6 py-3 -mb-px text-lg font-bold transition-all duration-300 ${
                activeTab === index
                  ? "text-blue-600 border-b-4 border-blue-600"
                  : "text-gray-500 hover:text-blue-500"
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <div className="p-6">
          {activeTab === 0 && <DumbListTab />}
          {activeTab === 1 && <SmartListTab />}
          {activeTab === 2 && <InfiniteScrollListTab />}
        </div>
      </div>
    </div>
  );
}

export default App;
