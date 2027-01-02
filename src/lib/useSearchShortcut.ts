import { useEffect } from "react";

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  );
}

export function useSearchShortcut(onOpen: () => void) {
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      const commandK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      const slash =
        e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey;
      if (!commandK && !slash) return;
      if (slash && (isTyping(e.target) || isTyping(document.activeElement)))
        return;
      const dialogOpen = Boolean(
        document.querySelector('[role="dialog"], dialog[open]'),
      );
      if (dialogOpen) return;
      e.preventDefault();
      onOpen();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [onOpen]);
}
