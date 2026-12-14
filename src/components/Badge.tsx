import { traditionClass, type Tradition } from "../catalog";

export function Badge({
  name,
  subtle = false,
}: {
  name: Tradition;
  subtle?: boolean;
}) {
  return (
    <span
      className={"badge " + traditionClass(name) + (subtle ? " subtle" : "")}
    >
      <span className="dot" aria-hidden="true" />
      {name}
    </span>
  );
}
