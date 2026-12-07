"use client";

import { cn } from "@/lib/utils";
import { useLightbox } from "@/components/ui/use-lightbox";
import { Lightbox } from "@/components/ui/lightbox";
import { LightboxImage } from "@/components/ui/lightbox-image";

export function ProjectImage({
  src,
  caption,
  className,
  imgClassName,
}: {
  src: string;
  caption?: string;
  /** Extra classes on the <figure> wrapper — e.g. a fixed height/aspect for grid cells or a horizontal-scroll strip. */
  className?: string;
  /** Extra classes on the <img> — e.g. `h-full object-cover` when the figure sets the box size. */
  imgClassName?: string;
}) {
  const lightbox = useLightbox();

  return (
    <>
      <figure className={cn("group relative overflow-hidden rounded-xl border border-hairline", className)}>
        <button type="button" onClick={lightbox.show} className="block size-full cursor-zoom-in">
          {/* eslint-disable-next-line @next/next/no-img-element -- CMS-hosted image, arbitrary remote host */}
          <img src={src} alt={caption ?? ""} className={cn("w-full", imgClassName)} />
        </button>
        {caption && (
          <figcaption className="pointer-events-none absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-black/75 px-2.5 py-1 text-[11px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
            {caption}
          </figcaption>
        )}
      </figure>

      {lightbox.open && (
        <Lightbox label={caption} onClose={lightbox.hide}>
          <LightboxImage src={src} alt={caption ?? ""} />
        </Lightbox>
      )}
    </>
  );
}
