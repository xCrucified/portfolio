import Image from "next/image";
import React, { useState } from "react";
import CloseButton from "@/components/shared/closeButton";
import Icon from "@/components/shared/icon";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/imports";

export interface Project {
  image: string;
  title: string;
  description: string;
}

interface Props {
  className?: string;
  /** null while loading */
  projects: Project[] | null;
  onClose: () => void;
}

const Thumbnail: React.FC<{ src: string; title: string }> = ({ src, title }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-zinc-900 @md:w-44">
      {failed ? (
        <div className="flex h-full w-full items-center justify-center text-xs text-zinc-600">No Image</div>
      ) : (
        <Image
          src={src}
          alt={title}
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 176px, 90vw"
          draggable={false}
          onError={() => setFailed(true)}
          className="object-cover"
        />
      )}
    </div>
  );
};

const Skeleton = () => (
  <div className="flex animate-pulse flex-col gap-4 @md:flex-row @md:items-center">
    <div className="aspect-video w-full shrink-0 rounded-lg bg-white/5 @md:w-44" />
    <div className="flex flex-1 flex-col gap-2">
      <div className="h-5 w-1/2 rounded bg-white/5" />
      <div className="h-4 w-full rounded bg-white/5" />
    </div>
  </div>
);

export const ProjectCard: React.FC<Props> = ({ className, projects, onClose }) => (
  <section className={cn("flex w-full min-h-0 flex-col p-3 sm:p-4 text-zinc-100 modal-bg", className)}>
    <div className="mb-3 flex w-full shrink-0 items-center justify-between px-1">
      <Label className="text-sm font-semibold uppercase tracking-widest text-zinc-400 sm:text-base">Projects</Label>
      <CloseButton onClose={onClose} />
    </div>

    <div className="scroll-area @container flex min-h-0 w-full flex-1 flex-col gap-6 rounded-xl bg-[#110c17]/60 p-3 sm:p-5">
      {projects === null ? (
        [0, 1, 2].map((i) => <Skeleton key={i} />)
      ) : projects.length > 0 ? (
        projects.map((project, index) => (
          <div key={project.title} className="fade-in flex w-full shrink-0 flex-col gap-5">
            <div className="flex w-full flex-col gap-4 @md:flex-row @md:items-center">
              <Thumbnail src={project.image} title={project.title} />
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="truncate text-lg font-medium tracking-tight">{project.title}</h3>
                  <p className="line-clamp-3 text-xs font-light leading-relaxed text-zinc-400 sm:text-sm">
                    {project.description}
                  </p>
                </div>
                <a
                  href={`https://github.com/xCrucified/${project.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="section flex h-11 w-11 shrink-0 items-center justify-center"
                >
                  <Icon file="arrow-right.svg" size={20} />
                </a>
              </div>
            </div>
            {index !== projects.length - 1 && <hr className="w-full border-t border-white/5 opacity-50" />}
          </div>
        ))
      ) : (
        <div className="py-10 text-center text-sm text-zinc-500">No projects found.</div>
      )}
    </div>

    <Label className="shrink-0 justify-center pt-3 text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
      {projects ? `${projects.length} Projects` : "Loading projects..."}
    </Label>
  </section>
);

export default ProjectCard;
