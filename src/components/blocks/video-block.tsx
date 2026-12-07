"use client";

import { useEffect, useRef } from "react";
import { Captions, Play } from "lucide-react";
import { captionsPreference } from "@/lib/persistent-toggle";
import type { VideoBlock as VideoBlockT, Project } from "@/lib/types";

export function VideoBlock({ block, project }: { block: VideoBlockT; project: Project }) {
  const captionsOn = captionsPreference.useValue();

  return (
    <div>
      {block.heading && <h3 className="type-subheading mb-3">{block.heading}</h3>}
      {block.fileUrl ? (
        <div className="overflow-hidden rounded-xl border border-hairline bg-black">
          <UploadedVideo src={block.fileUrl} autoplay={Boolean(block.autoplay)} />
        </div>
      ) : block.embedUrl ? (
        <div className="overflow-hidden rounded-xl border border-hairline">
          <iframe
            src={block.embedUrl}
            title={block.heading ?? "Project video"}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-hairline"
          style={{
            background: `linear-gradient(135deg, ${project.accent.primary}, ${project.accent.secondary})`,
          }}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-ink-em shadow-lg">
            <Play size={20} fill="currentColor" />
          </span>
          {captionsOn && (
            <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white">
              <Captions size={12} />
              Captions on
            </span>
          )}
          {block.duration && (
            <span className="absolute right-3 top-3 rounded-md bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white">
              {block.duration}
            </span>
          )}
        </div>
      )}
      {block.caption && <p className="type-meta mt-2">{block.caption}</p>}
    </div>
  );
}

/**
 * A self-hosted video file.
 *
 * - No `<source type>`: Sanity labels .mov uploads `video/quicktime`, which
 *   Chrome/Firefox reject outright even though the H.264 inside plays fine.
 *   Letting the browser sniff the file itself plays .mov and .mp4 alike.
 * - Natural aspect ratio (no forced 16:9), so 16:10 screen recordings aren't
 *   letterboxed.
 * - Autoplay (always muted) starts when the video scrolls into view and pauses
 *   when it leaves, rather than via the `autoplay` attribute: React doesn't
 *   server-render `muted`, so attribute autoplay is unreliable, and it would
 *   also start downloading every large video on the page at once. A video the
 *   visitor paused themselves stays paused.
 */
function UploadedVideo({ src, autoplay }: { src: string; autoplay: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!autoplay || !video) return;
    video.muted = true;
    let userPaused = false;
    let pausingForScroll = false;
    const onPause = () => {
      if (!pausingForScroll) userPaused = true;
      pausingForScroll = false;
    };
    const onPlay = () => {
      userPaused = false;
    };
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused && video.paused) video.play().catch(() => {});
        } else if (!video.paused) {
          pausingForScroll = true;
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, [autoplay]);

  return (
    <video
      ref={ref}
      src={src}
      controls
      playsInline
      muted={autoplay}
      loop={autoplay}
      preload="metadata"
      className="block h-auto max-h-[80vh] w-full"
    />
  );
}
