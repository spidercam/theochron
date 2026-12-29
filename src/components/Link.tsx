import type { ComponentPropsWithoutRef } from "react";

export interface LinkProps extends ComponentPropsWithoutRef<"a"> {
  href: string;
}

export function Link(props: LinkProps) {
  return <a {...props} />;
}

export default Link;
