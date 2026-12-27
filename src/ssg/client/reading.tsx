import { hydrateRoot } from "react-dom/client";
import { CompleteReading } from "../../components/CompleteReading";
import { hydrateShell } from "./hydrateShell";

hydrateShell();

const readingEl = document.querySelector<HTMLElement>(
  '[data-island="complete-reading"]',
);
if (readingEl?.dataset.id) {
  hydrateRoot(readingEl, <CompleteReading id={readingEl.dataset.id} />);
}
