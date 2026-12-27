import type { ComponentPropsWithoutRef } from "react";

export interface LinkProps extends ComponentPropsWithoutRef<"a"> {
  href: string;
  prefetch?: boolean;
}

export function Link({ prefetch: _prefetch, ...props }: LinkProps) {
  return <a {...props} />;
}

export default Link;
