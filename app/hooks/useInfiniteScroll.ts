import { useCallback, useRef, useState } from "react";

// Based on Infinite Scrolling With React - Tutorial by @WebDevSimplified: https://www.youtube.com/watch?v=NZKUirTtxcg
const useInfiniteScroll = (
  loadMoreCallback: () => Promise<void>,
  hasNextPage: boolean
) => {
  const observer = useRef<IntersectionObserver | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const lastElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isLoading) {
          setIsLoading(true);
          void loadMoreCallback().finally(() => setIsLoading(false));
        }
      });

      if (node) observer.current.observe(node);
    },
    [loadMoreCallback, hasNextPage, isLoading]
  );

  return { lastElementRef, isLoading };
};

export default useInfiniteScroll;
