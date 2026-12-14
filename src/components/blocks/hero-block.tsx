import type { HeroBlock as HeroBlockT, Project } from "@/lib/types";

// Just the banner. Role / year / industry / stack already show once in the
// case-study header at the top of the page, so they aren't repeated here.
export function HeroBlock({ block, project }: { block: HeroBlockT; project: Project }) {
  return (
    <div
      className="relative overflow-hidden rounded-xl"
      style={{
        background: `linear-gradient(135deg, ${project.accent.primary}, ${project.accent.secondary})`,
      }}
    >
      <div className="px-6 py-10 sm:px-10 sm:py-14">
        {block.eyebrow && <p className="type-eyebrow text-white/80">{block.eyebrow}</p>}
        <h1 className="type-display mt-2 text-white">{block.heading}</h1>
        {block.body && (
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/90">{block.body}</p>
        )}
      </div>
    </div>
  );
}
