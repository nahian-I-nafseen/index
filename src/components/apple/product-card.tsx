import { ChevronRight } from "lucide-react";

export interface ProductCardProps {
  /** Product name / logo text */
  headline: string;
  /** Tagline shown beneath the headline */
  subhead: string;
  /** Optional eyebrow label above headline */
  eyebrow?: string;
  /** CTA links */
  primaryLink?: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  /** Product image src */
  image: string;
  imageAlt: string;
  /** Theme */
  theme?: "dark" | "light";
}

export default function ProductCard({
  headline,
  subhead,
  eyebrow,
  primaryLink,
  secondaryLink,
  image,
  imageAlt,
  theme = "light",
}: ProductCardProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`relative flex flex-col items-center overflow-hidden rounded-xl px-4 pt-10 text-center sm:pt-12 ${
        isDark ? "bg-black text-[#f5f5f7]" : "bg-[#f5f5f7] text-[#1d1d1f]"
      }`}
    >
      {eyebrow && (
        <p className="mb-1 text-[14px] font-normal tracking-tight text-[#86868b] sm:text-[17px]">
          {eyebrow}
        </p>
      )}
      <h3 className="apple-headline text-[28px] font-semibold tracking-tight sm:text-[40px]">
        {headline}
      </h3>
      <p className="apple-subhead mt-1.5 text-[17px] tracking-tight sm:text-[19px] md:text-[21px]">
        {subhead}
      </p>

      {(primaryLink || secondaryLink) && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {primaryLink && (
            <a
              href={primaryLink.href}
              className={`apple-link text-[15px] sm:text-[17px] ${
                isDark ? "apple-link-light" : ""
              }`}
            >
              {primaryLink.label}
              <ChevronRight className="h-[13px] w-[13px]" strokeWidth={2} />
            </a>
          )}
          {secondaryLink && (
            <a
              href={secondaryLink.href}
              className={`apple-link text-[15px] sm:text-[17px] ${
                isDark ? "apple-link-light" : ""
              }`}
            >
              {secondaryLink.label}
              <ChevronRight className="h-[13px] w-[13px]" strokeWidth={2} />
            </a>
          )}
        </div>
      )}

      {/* Product image */}
      <div className="mt-3 flex w-full flex-1 items-end justify-center">
        <img
          src={image}
          alt={imageAlt}
          className="h-auto max-h-[260px] w-full max-w-[420px] object-contain sm:max-h-[300px]"
          loading="lazy"
        />
      </div>
    </section>
  );
}
