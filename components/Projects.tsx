import { ProjectCard } from "@/components/ProjectCard";
import { WorkPreviewSection } from "@/components/WorkPreviewSection";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <WorkPreviewSection
      id="projects"
      heading="Things I've built"
      items={projects.map((project) => ({
        title: project.name,
        href: project.link,
        summary: project.summary,
        metadata: project.category,
        image: project.image,
        card: <ProjectCard project={project} />,
      }))}
    />
  );
}
