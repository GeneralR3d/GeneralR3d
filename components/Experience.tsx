import Image from "next/image";
import { WorkPreviewSection } from "@/components/WorkPreviewSection";
import { experiences, type Experience as Role } from "@/lib/data";

function ExperienceDetails({ role }: { role: Role }) {
  const isPortrait = role.image && role.image.height > role.image.width;

  return (
    <article className="work-card experience-card" data-portrait={isPortrait || undefined}>
      <div className="work-card-category">{role.period}</div>
      {role.image && (
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${role.image.src}`}
          alt={`${role.company} experience`}
          width={role.image.width}
          height={role.image.height}
          className="work-card-image experience-card-image"
        />
      )}
      <div className="work-card-details">
        <div>
          <h3 className="work-card-title">{role.company}</h3>
          <p className="work-card-description">{role.role}</p>
          <p className="experience-card-location">{role.location}</p>
        </div>
        <ul className="experience-card-bullets">
          {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        <ul className="experience-card-tags" role="list" aria-label="Technologies and skills">
          {role.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <WorkPreviewSection
      id="experience"
      heading="Where I've worked"
      items={experiences.map((role) => ({
        title: role.company,
        summary: role.role,
        metadata: role.period,
        image: role.image,
        card: <ExperienceDetails role={role} />,
      }))}
    />
  );
}
