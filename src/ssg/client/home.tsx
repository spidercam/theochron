import { hydrateRoot } from "react-dom/client";
import { App } from "../../App";
import type { Entry } from "../../catalog";
import type { StudySummary } from "../../components/GuideLink";
import { AppPreferences } from "../../components/AppPreferences";
import { OfflineRegistrar } from "../../components/OfflineRegistrar";
import type { fields } from "../../studies";
import { readProps } from "./hydrateShell";

interface HomeProps {
  readings: Entry[];
  fields: typeof fields;
  studies: StudySummary[];
}

const el = document.getElementById("app");
if (el) {
  const props = readProps<HomeProps>();
  hydrateRoot(
    el,
    <AppPreferences>
      <App {...props} />
      <OfflineRegistrar />
    </AppPreferences>,
  );
}
