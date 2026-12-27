import { hydrateRoot } from "react-dom/client";
import { HistoricalTimelineClient } from "../../components/HistoricalTimelineClient";
import { hydrateShell } from "./hydrateShell";

hydrateShell();
const el = document.getElementById("page-root");
if (el) hydrateRoot(el, <HistoricalTimelineClient />);
