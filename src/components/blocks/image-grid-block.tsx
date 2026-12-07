import { cn } from "@/lib/utils";
import { ProjectImage } from "./project-image";
import type { ImageGridBlock as ImageGridBlockT } from "@/lib/types";

// Static class strings so Tailwind can see them (no dynamic `grid-cols-${n}`).
// Each step collapses to fewer columns on narrower screens.
const GRID_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
};

export function ImageGridBlock({ block }: { block: ImageGridBlockT }) {
  const items = block.items.filter(
    (item): item is typeof item & { image: string } => Boolean(item.image),
  );
  const columns = block.columns ?? 2;

  return (
    <div>
      {block.heading && <h3 className="type-subheading mb-3">{block.heading}</h3>}
      <div className={cn("grid items-start gap-4", GRID_COLS[columns] ?? GRID_COLS[2])}>
        {items.map((item, i) => (
          <ProjectImage
            key={i}
            src={item.image}
            caption={item.caption}
            // A span-2 cell goes full-width only once the grid actually has 2+
            // columns; in a single-column grid there's nothing wider to span.
            className={item.span === 2 && columns > 1 ? "sm:col-span-2" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
