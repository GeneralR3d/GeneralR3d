import { WorkPreviewSection } from "@/components/WorkPreviewSection";
import { getAllPosts, formatDate } from "@/lib/blog";

export const metadata = {
  title: "Blog — Ding Ren",
  description: "Thoughts on tech, startups, and the things I'm building.",
};

export default function BlogListPage() {
  const items = getAllPosts().map((post) => {
    const metadata = [post.date && formatDate(post.date), `${post.readTime} min read`].filter(Boolean).join(" · ");
    const summary = post.subtitle || post.description;

    return {
      title: post.title,
      articleHref: `/blog/${post.slug}`,
      summary: summary || metadata,
      metadata: summary ? metadata : "",
    };
  });

  return (
    <main>
      <WorkPreviewSection
        id="blog"
        heading="Blog"
        items={items}
        emptyMessage="No posts yet. Check back soon."
      />
    </main>
  );
}
