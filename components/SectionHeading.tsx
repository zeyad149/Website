import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Center the heading block (default) or align it to the text start. */
  align?: "center" | "start";
};

/** Consistent eyebrow + title (+ optional intro) used by every section. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-start items-start";

  return (
    <Reveal>
      <div className={`flex flex-col gap-4 ${alignment}`}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="max-w-3xl text-3xl font-bold leading-tight text-sand-100 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {intro ? (
          <p className="max-w-2xl text-base leading-relaxed text-sand-300 sm:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
