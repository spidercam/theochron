import { hydrateRoot } from "react-dom/client";
import { ScriptureIndexClient } from "../../components/ScriptureIndexClient";
import { hydrateShell, readProps } from "./hydrateShell";

interface ScriptureProps {
  studies: {
    id: string;
    title: string;
    discipline: string;
    history: string;
    objection: string;
  }[];
}

hydrateShell();
const el = document.getElementById("page-root");
if (el) {
  const props = readProps<ScriptureProps>();
  hydrateRoot(el, <ScriptureIndexClient {...props} />);
}
