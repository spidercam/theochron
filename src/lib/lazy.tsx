"use client";

import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";

export function lazyComponent<P extends object>(
  loader: () => Promise<ComponentType<P>>,
  options?: { loading?: ComponentType; ssr?: boolean },
): ComponentType<P> {
  const Lazy = lazy(() =>
    loader().then((Component) => ({ default: Component })),
  );
  const Loading = options?.loading;
  const ssr = options?.ssr ?? true;

  return function LazyWrapper(props: P) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
      setMounted(true);
    }, []);
    if (!ssr && !mounted) return null;
    if (typeof window === "undefined") return Loading ? <Loading /> : null;
    return (
      <Suspense fallback={Loading ? <Loading /> : null}>
        <Lazy {...props} />
      </Suspense>
    );
  };
}
