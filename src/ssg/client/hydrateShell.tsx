import { hydrateRoot } from "react-dom/client";
import { AppPreferences } from "../../components/AppPreferences";
import { OfflineRegistrar } from "../../components/OfflineRegistrar";
import { SiteHeader, type NavSection } from "../../components/SiteHeader";

export function hydrateShell() {
  const el = document.getElementById("header-root");
  if (!el) return;
  const active = (el.dataset.active || undefined) as NavSection | undefined;
  hydrateRoot(
    el,
    <AppPreferences>
      <SiteHeader active={active} />
      <OfflineRegistrar />
    </AppPreferences>,
  );
}

export function readProps<T>(): T {
  const el = document.getElementById("__THEOCHRON__");
  return JSON.parse(el?.textContent || "{}") as T;
}
