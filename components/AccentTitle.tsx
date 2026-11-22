import type { AccentText } from "@/types";

/** Renders `{pre}<accent>{post}` with the accent word in the brand colour. */
export function AccentTitle({ value }: { value: AccentText }) {
  return (
    <>
      {value.pre}
      <span className="text-purple-400">{value.accent}</span>
      {value.post}
    </>
  );
}
