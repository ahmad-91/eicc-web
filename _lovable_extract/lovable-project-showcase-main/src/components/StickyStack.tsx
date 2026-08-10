import type { ReactNode } from "react";

/**
 * Sticky-scroll stacked cards.
 * Each card sticks at an increasing top offset so previous cards remain
 * visible underneath as the user scrolls — creating a layered stack effect.
 */
export function StickyStack({
  children,
  offset = 96,
  step = 22,
  gap = 24,
}: {
  children: ReactNode[];
  offset?: number;
  step?: number;
  gap?: number;
}) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className="relative" style={{ paddingBottom: items.length * 40 }}>
      {items.map((child, i) => (
        <div
          key={i}
          className="sticky"
          style={{
            top: `${offset + i * step}px`,
            marginBottom: i === items.length - 1 ? 0 : gap,
            zIndex: i + 1,
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
