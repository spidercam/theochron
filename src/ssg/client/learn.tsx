import { hydrateRoot } from "react-dom/client";
import { Learning } from "../../components/Learning";
import { hydrateShell } from "./hydrateShell";

hydrateShell();
const el = document.getElementById("page-root");
if (el) hydrateRoot(el, <Learning />);
