import React from "react";

const items = Array.from({ length: 100000 }, (_, index) => `Item ${index}`);

const DumbListTab = () => (
  <div className="overflow-y-auto h-[400px] bg-white rounded-xl shadow-inner p-4">
    {items.map((item, index) => (
      <div
        key={index}
        className="py-3 px-4 border-b border-gray-100 last:border-b-0 text-gray-700 font-medium hover:bg-gray-50 transition-colors duration-200"
      >
        {item}
      </div>
    ))}
  </div>
);

export default DumbListTab;
