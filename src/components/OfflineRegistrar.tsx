"use client";

import { useEffect } from "react";

export function OfflineRegistrar() {
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !window.isSecureContext ||
      !("serviceWorker" in navigator)
    )
      return;

    const pathname = window.location.pathname;
    // The first document and its assets can finish before the worker takes
    // control.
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
                url.pathname.startsWith("/assets/"),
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
  }, []);

  return null;
}
