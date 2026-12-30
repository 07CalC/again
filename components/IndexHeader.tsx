import Image from "next/image";

type Section = "writing" | "projects" | "now" | "shelf" | "inside";

export default function IndexHeader({
  section,
  title,
  children,
}: {
  section: Section;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="relative flex items-center justify-between gap-8 pb-12 pt-14 md:py-16">
      <div>
        <p className="voice-label">/{section}</p>
        <h1 className="voice-display mt-4 pr-[24vw] text-[clamp(2.3rem,10vw,3rem)] md:pr-0 lg:text-6xl">
          {title}
          <span className="text-accent">.</span>
        </h1>
        {children}
      </div>
      <Image
        src={`/${section}.png`}
        width={96}
        height={72}
        className="index-art"
        alt=""
        unoptimized
      />
    </header>
  );
}
