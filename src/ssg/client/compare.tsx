import { hydrateRoot } from "react-dom/client";
import { ComparisonMatrixClient } from "../../components/ComparisonMatrixClient";
import { hydrateShell } from "./hydrateShell";

hydrateShell();
const el = document.getElementById("page-root");
if (el) hydrateRoot(el, <ComparisonMatrixClient />);
