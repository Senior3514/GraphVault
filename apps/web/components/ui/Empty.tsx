/**
 * Tiny inline empty-state line (e.g. "No backlinks yet") for a list inside an
 * already-labelled section. Not for a full empty pane - see the graph view's
 * own illustrated `EmptyState` for that heavier pattern.
 */
export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-neutral-600">{children}</p>;
}
