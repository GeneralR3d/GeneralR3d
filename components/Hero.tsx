import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col justify-center px-(--page-gutter) py-4 sm:py-8 lg:py-12"
    >
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/profile.webp`}
        alt="Portrait of Ding Ren"
        width={384}
        height={384}
        priority
        className="mb-4 h-auto w-[clamp(5rem,15svh,8rem)] border border-(--border) sm:mb-6 sm:w-[clamp(7rem,22svh,10rem)]"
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
