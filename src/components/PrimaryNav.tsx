"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@ui-sdk/react/popover";

export function PrimaryNav({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 980px)");
    const close = () => setOpen(false);
    mobile.addEventListener("change", close);
    return () => mobile.removeEventListener("change", close);
  }, [open]);

  return (
    <>
      <nav className="desktop-nav" aria-label={label}>
        {children}
      </nav>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="nav-trigger" aria-label="Navigation menu">
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </PopoverTrigger>
        <PopoverContent
          className="nav-panel"
          aria-label="Navigation menu"
          align="end"
          sideOffset={8}
        >
          <nav
            aria-label={label}
            onClick={(event) => {
              if ((event.target as Element).closest("a, button"))
                setOpen(false);
            }}
            onKeyDown={(event) => {
              const target = event.target as Element;
              if (
                (event.key === "Enter" && target.closest("a, button")) ||
                (event.key === " " && target.closest("button"))
              ) {
                setOpen(false);
              }
            }}
          >
            {children}
          </nav>
        </PopoverContent>
      </Popover>
    </>
  );
}
