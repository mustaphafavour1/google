import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ProjectCoverImage } from "@/components/blocks/project-cover-image";
import { ProjectSummaryPanel } from "./project-summary-panel";
import type { Project, ProjectLink } from "@/lib/types";

export function ProjectHeader({ project, contactEmail }: { project: Project; contactEmail: string }) {
  const coverSrc = project.coverImage;
  // The first link sits beside the title as the primary call to action; any
  // others stay in the row below the meta line.
  const [primaryLink, ...otherLinks] = project.links;

  return (
    <div className="mb-10">
      <span className="type-eyebrow text-ink-muted">{project.industry}</span>
      {/* One line from sm up: a long title wraps within itself so AI-Summary
          stays at the far end of the title line. On phones the buttons drop
          to their own row under the title. */}
      <div className="mt-1 flex flex-wrap items-center gap-3 sm:flex-nowrap">
        <h1 className="type-display min-w-0 text-ink-em">{project.name}</h1>
        {primaryLink && (
          <div className="shrink-0">
            <ProjectLinkButton link={primaryLink} />
          </div>
        )}
        <div className="ml-auto shrink-0">
          <ProjectSummaryPanel project={project} contactEmail={contactEmail} />
        </div>
      </div>
      <p className="mt-2 max-w-2xl text-[14px] text-ink-soft sm:text-[15px]">{project.oneLiner}</p>

      <div className="mt-10 flex flex-wrap items-center gap-x-14 gap-y-3">
        <MetaItem label="Year" value={String(project.year)} mono />
        <MetaItem label="Industry" value={project.industry} />
        <MetaItem label="Role" value={project.role} />
        {project.techStack.length > 0 && <MetaItem label="Stack" value={project.techStack.join(" | ")} />}
      </div>

      {otherLinks.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {otherLinks.map((link) => (
            <ProjectLinkButton key={link.url} link={link} />
          ))}
        </div>
      )}

      {project.showCoverOnCaseStudy === false ? null : coverSrc ? (
        <ProjectCoverImage src={coverSrc} alt={project.name} accent={project.accent} />
      ) : (
        <div
          className="relative mt-6 h-64 w-full overflow-hidden rounded-2xl sm:h-80"
          style={{
            background: `linear-gradient(135deg, ${project.accent.primary}, ${project.accent.secondary})`,
          }}
        />
      )}
    </div>
  );
}

function ProjectLinkButton({ link }: { link: ProjectLink }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
    >
      {link.label}
      <ArrowUpRight size={13} />
    </a>
  );
}

function MetaItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="type-label">{label}</p>
      <p className={mono ? "data-mono mt-0.5 text-[13px] text-ink-strong" : "mt-0.5 text-[13px] font-medium text-ink-strong"}>
        {value}
      </p>
    </div>
  );
}
