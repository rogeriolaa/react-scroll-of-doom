import React from "react";
import { FixedSizeList as List } from "react-window";

const items = Array.from({ length: 100000 }, (_, index) => `Item ${index}`);

const SmartListItem = ({ index, style }) => (
  <div
    className="py-3 px-4 border-b border-gray-100 last:border-b-0 text-gray-700 font-medium hover:bg-gray-50 transition-colors duration-200"
    style={style}
  >
    {items[index]}
  </div>
);

const SmartListTab = () => (
  <div className="bg-white rounded-xl shadow-inner">
    <List height={400} width="100%" itemCount={items.length} itemSize={40}>
      {SmartListItem}
    </List>
  </div>
);

export default SmartListTab;
