import { hydrateRoot } from "react-dom/client";
import { NotebookClient } from "../../components/NotebookClient";
import { hydrateShell } from "./hydrateShell";

hydrateShell();
const el = document.getElementById("page-root");
if (el) hydrateRoot(el, <NotebookClient />);
