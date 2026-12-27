"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function OfflineRegistrar() {
  const pathname = usePathname();
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !window.isSecureContext ||
      !("serviceWorker" in navigator)
    )
      return;

    // The first document and its assets can finish before the worker takes
    // control. Client-side transitions also skip the HTML request entirely.
    const firstVisit = !navigator.serviceWorker.controller;
    async function rememberPage() {
      await navigator.serviceWorker.register("/sw.js");
      const registration = await navigator.serviceWorker.ready;
      const assets = firstVisit
        ? performance
            .getEntriesByType("resource")
            .map((entry) => new URL(entry.name))
            .filter(
              (url) =>
                url.origin === location.origin &&
                url.pathname.startsWith("/_next/static/"),
            )
            .map((url) => url.pathname)
        : [];
      registration.active?.postMessage({
        type: "remember-page",
        pathname,
        assets,
      });
    }
    void rememberPage().catch(() => undefined);
  }, [pathname]);

  return null;
}
