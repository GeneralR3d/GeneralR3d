import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/data";

export function ProjectCard({ project }: { project: Project }) {
  const isPortrait = project.image.height > project.image.width;

  return (
    <article className="work-card" data-portrait={isPortrait || undefined}>
      <div className="work-card-category">{project.category}</div>
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.image.src}`}
        alt={`${project.name} project artwork`}
        width={project.image.width}
        height={project.image.height}
        className="work-card-image"
      />
      <div className="work-card-details">
        <h3 className="work-card-title">
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="work-card-link">
            {project.name}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </h3>
        <p className="work-card-description">{project.description}</p>
      </div>
    </article>
  );
}
