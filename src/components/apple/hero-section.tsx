import { ChevronRight } from "lucide-react";

export interface HeroSectionProps {
  /** Product name / headline */
  headline: string;
  /** Tagline shown beneath the headline */
  subhead: string;
  /** Optional small label above headline (e.g. "New") */
  eyebrow?: string;
  /** CTA links */
  primaryLink?: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  /** Product image src */
  image: string;
  imageAlt: string;
  /** Theme: dark = black background with light text, light = white background */
  theme?: "dark" | "light";
  /** Image aspect treatment */
  imageClassName?: string;
}

export default function HeroSection({
  headline,
  subhead,
  eyebrow,
  primaryLink,
  secondaryLink,
  image,
  imageAlt,
  theme = "light",
  imageClassName,
}: HeroSectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`relative w-full ${
        isDark ? "bg-black text-[#f5f5f7]" : "bg-[#f5f5f7] text-[#1d1d1f]"
      }`}
    >
      <div className="flex flex-col items-center px-4 pt-12 text-center sm:pt-14 md:pt-16">
        {eyebrow && (
          <p
            className={`mb-1 text-[17px] font-normal tracking-tight sm:text-[19px] md:text-[21px] ${
              isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2 className="apple-headline text-[40px] font-semibold tracking-tight sm:text-[56px] md:text-[80px]">
          {headline}
        </h2>
        <p className="apple-subhead mt-2 text-[21px] tracking-tight sm:text-[24px] md:text-[28px]">
          {subhead}
        </p>

        {(primaryLink || secondaryLink) && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {primaryLink && (
              <a
                href={primaryLink.href}
                className={`apple-link ${isDark ? "apple-link-light" : ""}`}
              >
                {primaryLink.label}
                <ChevronRight className="h-[15px] w-[15px]" strokeWidth={2} />
              </a>
            )}
            {secondaryLink && (
              <a
                href={secondaryLink.href}
                className={`group inline-flex items-center rounded-full px-5 py-2 text-[15px] font-normal transition ${
                  isDark
                    ? "bg-[#2997ff] text-white hover:bg-[#147ce5]"
                    : "bg-[#0066cc] text-white hover:bg-[#0058b0]"
                }`}
              >
                {secondaryLink.label}
              </a>
            )}
          </div>
        )}
      </div>

      {/* Product image */}
      <div className="mt-3 flex justify-center px-4 pb-0 sm:mt-4">
        <img
          src={image}
          alt={imageAlt}
          className={`h-auto w-full max-w-[800px] object-contain ${imageClassName ?? ""}`}
          loading="lazy"
        />
      </div>
    </section>
  );
}
