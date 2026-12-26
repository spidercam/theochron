import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

// Pass a stable, filtered collection. Keep previous batches mounted so
// scrolling back preserves focus, expanded details, and reading position.
export function useProgressiveList<T>(
  items: readonly T[],
  batchSize: number,
  enabled = true,
) {
  const [limit, setLimit] = useState(batchSize);
  const sentinel = useRef<HTMLButtonElement>(null);
  const hasMore = enabled && limit < items.length;
  const [previousResults, setPreviousResults] = useState(items);
  if (previousResults !== items) {
    setPreviousResults(items);
    setLimit(batchSize);
  }

  const showMore = useCallback(
    () => setLimit((n) => n + batchSize),
    [batchSize],
  );
  const showAll = useCallback(() => setLimit(items.length), [items.length]);
  const reveal = useCallback(
    (index: number) => {
      setLimit((n) =>
        Math.max(n, Math.ceil((index + 1) / batchSize) * batchSize),
      );
    },
    [batchSize],
  );

  useEffect(() => {
    const button = sentinel.current;
    if (!hasMore || !button || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) showMore();
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, [hasMore, showMore]);
  useEffect(() => {
    if (!hasMore) return;
    function printAll() {
      flushSync(showAll);
    }
    window.addEventListener("beforeprint", printAll);
    return () => window.removeEventListener("beforeprint", printAll);
  }, [hasMore, showAll]);

  return {
    visible: items.slice(0, limit),
    sentinel,
    hasMore,
    showAll,
    showMore,
    reveal,
  };
}
