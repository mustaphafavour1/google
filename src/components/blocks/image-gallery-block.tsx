import { cn } from "@/lib/utils";
import { ProjectImage } from "./project-image";
import type { ImageGalleryBlock as ImageGalleryBlockT } from "@/lib/types";

// All strip items share one height; the per-image aspect sets each one's
// width, so the row stays a clean, aligned horizontal strip.
const ASPECT: Record<string, string> = {
  wide: "aspect-[16/10]",
  square: "aspect-square",
  tall: "aspect-[3/4]",
};

export function ImageGalleryBlock({ block }: { block: ImageGalleryBlockT }) {
  const images = block.images.filter(
    (image): image is typeof image & { src: string } => Boolean(image.src),
  );

  return (
    <div>
      {block.heading && <h3 className="type-subheading mb-3">{block.heading}</h3>}
      <div className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 [scrollbar-width:thin]">
        {images.map((image, i) => (
          <ProjectImage
            key={i}
            src={image.src}
            caption={image.caption}
            className={cn(
              "h-64 shrink-0 snap-start sm:h-80",
              ASPECT[image.aspect ?? "wide"] ?? ASPECT.wide,
            )}
            imgClassName="h-full object-cover"
          />
        ))}
      </div>
    </div>
  );
}
