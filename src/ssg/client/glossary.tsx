import { hydrateRoot } from "react-dom/client";
import { GlossaryClient } from "../../components/GlossaryClient";
import type { fields } from "../../studies";
import { hydrateShell, readProps } from "./hydrateShell";

interface GlossaryProps {
  fields: typeof fields;
  studies: { id: string; title: string }[];
}

hydrateShell();
const el = document.getElementById("page-root");
if (el) {
  const props = readProps<GlossaryProps>();
  hydrateRoot(el, <GlossaryClient {...props} />);
}
