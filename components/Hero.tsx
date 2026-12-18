import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-var(--nav-height))] flex-col justify-center px-(--page-gutter) py-12"
    >
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/profile.webp`}
        alt="Portrait of Ding Ren"
        width={384}
        height={384}
        priority
        className="mb-4 h-auto w-32 border border-(--border) sm:mb-6 sm:w-40"
      />
      <h1 className="text-2xl leading-tight tracking-tight sm:text-4xl">
        Hello! I&apos;m Ding Ren
      </h1>
      <div className="mt-5 max-w-[60ch] space-y-3 text-sm leading-relaxed text-(--fg-muted) sm:mt-7 sm:text-base">
        <p>
          I&apos;m a full-stack and AI engineer based in Singapore, I enjoy thinking
          about interesting problems. Currently obsessed with AI memory and alignment.
          I&apos;m passionate about startups and always looking for opportunities to grow
          and solve interesting problems.
        </p>
        <p>If you are a startup building interesting products, lets talk!</p>
      </div>
    </section>
  );
}
