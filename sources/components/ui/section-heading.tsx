import { revealAttrs } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  /** Bật scroll reveal; số càng lớn càng xuất hiện trễ. */
  revealOrder?: number;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
  revealOrder,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("max-w-3xl", className)}
      {...(revealOrder === undefined ? {} : revealAttrs(revealOrder))}
    >
      <span className="mb-2 block font-sans text-xs font-semibold tracking-[0.14em] text-sage uppercase">
        {eyebrow}
      </span>
      <h2
        className={cn(
          "font-display text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-semibold tracking-[-0.015em] text-ink",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[62ch] text-base leading-[1.65] text-sage text-justify md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
