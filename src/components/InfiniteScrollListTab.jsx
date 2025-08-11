import React, { useState } from "react";
import { FixedSizeList as List } from "react-window";
import InfiniteLoader from "react-window-infinite-loader";

const TOTAL_ITEMS = 10000;
const PAGE_SIZE = 50;

const initialItems = Array.from({ length: 50 }, (_, index) => `Item ${index}`);

const InfiniteListItem = ({ index, style, data }) => {
  const item = data[index];
  return (
    <div
      className="py-3 px-4 border-b border-gray-100 last:border-b-0 text-gray-700 font-medium hover:bg-gray-50 transition-colors duration-200"
      style={style}
    >
      {item || "Loading..."}
    </div>
  );
};

const InfiniteScrollListTab = () => {
  const [items, setItems] = useState(initialItems);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);

  const isItemLoaded = (index) => !!items[index];

  const loadMoreItems = async (startIndex, stopIndex) => {
    if (isNextPageLoading || !hasNextPage) {
      return;
    }
    setIsNextPageLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 250)); // Simulate API call
    const newItems = Array.from(
      { length: stopIndex - startIndex + 1 },
      (_, index) => `Item ${startIndex + index} (Fetched)`
    );
    setItems((prevItems) => [...prevItems, ...newItems]);
    setHasNextPage(items.length + newItems.length < TOTAL_ITEMS);
    setIsNextPageLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-inner">
      <InfiniteLoader
        isItemLoaded={isItemLoaded}
        itemCount={hasNextPage ? items.length + 1 : items.length}
        loadMoreItems={loadMoreItems}
      >
        {({ onItemsRendered, ref }) => (
          <List
            height={400}
            width="100%"
            itemCount={hasNextPage ? items.length + 1 : items.length}
            itemSize={40}
            onItemsRendered={onItemsRendered}
            ref={ref}
            itemData={items}
          >
            {InfiniteListItem}
          </List>
        )}
      </InfiniteLoader>
    </div>
  );
};

export default InfiniteScrollListTab;
