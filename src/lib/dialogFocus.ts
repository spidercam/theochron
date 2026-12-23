// Attach to a title keyed by the current item. Only move focus when
// navigating inside an open dialog. The SDK handles opening and closing.
export function focusDialogTitle(title: HTMLElement | null) {
  const dialog = title?.closest<HTMLElement>('[role="dialog"]');
  if (!title || !dialog?.matches(":popover-open")) return;
  dialog.scrollTop = 0;
  title.focus({ preventScroll: true });
}
