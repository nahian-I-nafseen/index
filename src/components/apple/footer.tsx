const FOOTER_COLUMNS: { title: string; links: string[] }[] = [
  {
    title: "Shop and Learn",
    links: [
      "Store",
      "Mac",
      "iPad",
      "iPhone",
      "Watch",
      "AirPods",
      "TV & Home",
      "AirTag",
      "Accessories",
      "Gift Cards",
    ],
  },
  {
    title: "Apple Wallet",
    links: ["Wallet", "Apple Card", "Apple Pay", "Apple Cash"],
  },
  {
    title: "Account",
    links: [
      "Manage Your Apple Account",
      "Apple Store Account",
      "iCloud.com",
    ],
  },
  {
    title: "Entertainment",
    links: [
      "Apple One",
      "Apple TV+",
      "Apple Music",
      "Apple Arcade",
      "Apple Fitness+",
      "Apple News+",
      "Apple Podcasts",
      "Apple Books",
      "App Store",
    ],
  },
  {
    title: "Apple Store",
    links: [
      "Find a Store",
      "Genius Bar",
      "Today at Apple",
      "Group Reservations",
      "Apple Camp",
      "Apple Store App",
      "Certified Refurbished",
      "Apple Trade In",
      "Financing",
      "Order Status",
      "Shopping Help",
    ],
  },
  {
    title: "For Business",
    links: ["Apple and Business", "Shop for Business"],
  },
  {
    title: "For Education",
    links: ["Apple and Education", "Shop for K-12", "Shop for College"],
  },
  {
    title: "For Healthcare",
    links: [
      "Apple in Healthcare",
      "Health on Apple Watch",
      "Health Records on iPhone",
    ],
  },
  {
    title: "Apple Values",
    links: [
      "Accessibility",
      "Education",
      "Environment",
      "Inclusion and Diversity",
      "Privacy",
      "Racial Equity and Justice",
      "Supplier Responsibility",
    ],
  },
  {
    title: "About Apple",
    links: [
      "Newsroom",
      "Apple Leadership",
      "Career Opportunities",
      "Investors",
      "Ethics & Compliance",
      "Events",
      "Contact Apple",
    ],
  },
];

const LEGAL_LINKS = [
  "Privacy Policy",
  "Terms of Use",
  "Sales and Refunds",
  "Legal",
  "Site Map",
];

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f7] text-[#6e6e73]">
      <div className="mx-auto max-w-[980px] px-4 py-5 sm:px-6">
        {/* Footnotes */}
        <div className="space-y-3 border-b border-[#d2d2d7] pb-5 text-[12px] leading-[1.5] text-[#6e6e73]">
          <p>
            * Pricing displayed reflects 12-month installment financing with
            Apple Card. Subject to credit approval and credit limit. Taxes and
            shipping are not included. Available for qualifying applicants in
            the United States.
          </p>
          <p>
            A subscription is required for Apple TV+, Apple Music, Apple Arcade,
            Apple News+, and Apple Fitness+.
          </p>
          <p>
            Features are subject to change. Some features, applications, and
            services may not be available in all regions or all languages.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-[#d2d2d7] py-5 sm:grid-cols-3 md:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="min-w-0">
              <h4 className="mb-2 text-[12px] font-semibold text-[#1d1d1f]">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12px] leading-[1.5] text-[#6e6e73] transition-colors hover:text-[#1d1d1f] hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* More ways to shop */}
        <div className="border-b border-[#d2d2d7] py-4 text-[12px] leading-[1.5] text-[#6e6e73]">
          More ways to shop:{" "}
          <a href="#" className="text-[#0066cc] hover:underline">
            Find an Apple Store
          </a>{" "}
          or{" "}
          <a href="#" className="text-[#0066cc] hover:underline">
            other retailer
          </a>{" "}
          near you. Or call 1-800-MY-APPLE.
        </div>

        {/* Legal bar */}
        <div className="flex flex-col gap-3 py-4 text-[12px] leading-[1.5] text-[#6e6e73] md:flex-row md:items-center md:justify-between">
          <p>
            Copyright &copy; {new Date().getFullYear()} Apple Inc. All rights
            reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {LEGAL_LINKS.map((link, idx) => (
              <li key={link} className="flex items-center">
                <a
                  href="#"
                  className="text-[12px] text-[#6e6e73] transition-colors hover:text-[#1d1d1f] hover:underline"
                >
                  {link}
                </a>
                {idx < LEGAL_LINKS.length - 1 && (
                  <span className="mx-2 hidden text-[#d2d2d7] sm:inline">|</span>
                )}
              </li>
            ))}
          </ul>
          <p className="md:text-right">United States</p>
        </div>
      </div>
    </footer>
  );
}
