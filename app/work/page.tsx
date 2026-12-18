import Link from "next/link";

export const metadata = {
  title: "Work — Ding Ren",
  description: "Ding Ren’s engineering experience and projects.",
};

export default function WorkPage() {
  return (
    <main className="px-(--page-gutter) py-(--page-top)">
      <h1 className="mb-6 text-2xl">Work</h1>
      <ul className="flex flex-wrap gap-6">
        <li><Link href="/experience" className="underline underline-offset-4">Experience</Link></li>
        <li><Link href="/projects" className="underline underline-offset-4">Projects</Link></li>
      </ul>
    </main>
  );
}
