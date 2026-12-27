import { hydrateRoot } from "react-dom/client";
import type { Division } from "../../catalog";
import { DivisionGuide, StudyGuide } from "../../components/StudyGuide";
import type { Area } from "../../studies";
import { hydrateShell, readProps } from "./hydrateShell";

type DoctrineProps =
  | { kind: "division"; division: Division }
  | { kind: "area"; area: Area }
  | { kind: "study"; area: Area; studyId: string };

hydrateShell();
const el = document.getElementById("page-root");
if (el) {
  const props = readProps<DoctrineProps>();
  if (props.kind === "division") {
    hydrateRoot(el, <DivisionGuide division={props.division} />);
  } else if (props.kind === "area") {
    hydrateRoot(el, <StudyGuide area={props.area} timeline={false} />);
  } else {
    hydrateRoot(
      el,
      <StudyGuide area={props.area} studyId={props.studyId} timeline={false} />,
    );
  }
}
