"use client";
import { useNotebook } from "../lib/notebook";
export function CompleteReading({ id }: { id: string }) {
  const { data, toggleCompleted } = useNotebook();
  const done = data.completedStudies.includes(id);
  return (
    <button
      type="button"
      className="pill-btn"
      aria-pressed={done}
      onClick={() => toggleCompleted(id)}
    >
      {done ? "✓ Completed · Mark incomplete" : "Mark complete"}
    </button>
  );
}
