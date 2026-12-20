import { ArrowUpRight } from "lucide-react";
import { WorkPreviewSection } from "@/components/WorkPreviewSection";
import { publications } from "@/lib/data";

export const metadata = {
  title: "Publications — Ding Ren",
  description: "Research publications and thesis by Ding Ren Tuan.",
};

export default function PublicationsPage() {
  const items = publications.map((publication) => {
    const abstractId = `${publication.slug}-abstract`;

    return {
      title: publication.title,
      href: publication.link,
      summary: `${publication.venue} · ${publication.description}`,
      metadata: publication.date,
      previewDescriptionId: abstractId,
      card: (
        <article className="work-card publication-card">
          <div className="publication-card-header">
            <h2 className="work-card-title">{publication.title}</h2>
            <p className="publication-card-attribution">{publication.venue} · {publication.date}</p>
            <a
              href={publication.link}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card-link publication-card-link"
              aria-label={`Show publication: ${publication.title}`}
            >
              Show publication<ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="work-card-description">{publication.description}</p>
          </div>
          <h3 className="work-card-category">Abstract</h3>
          <p id={abstractId} className="work-card-description">{publication.abstract}</p>
          <p className="publication-card-attribution">
            {publication.authors}
            {publication.license && (
              <> · <a href={publication.license.href} className="work-card-link underline">{publication.license.label}</a></>
            )}
          </p>
        </article>
      ),
    };
  });

  return (
    <main>
      <WorkPreviewSection id="publications" heading="Publications" items={items} textOnly />
    </main>
  );
}
