"use client";

import { useEffect, useState } from "react";
import { Search, ShoppingBag, X, Menu } from "lucide-react";

const NAV_ITEMS = [
  "Store",
  "Mac",
  "iPad",
  "iPhone",
  "Watch",
  "AirPods",
  "TV & Home",
  "Entertainment",
  "Accessories",
  "Support",
];

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 44"
      className={className}
      aria-label="Apple"
      role="img"
      aria-hidden="false"
    >
      <path
        fill="currentColor"
        d="m13.0729 17.6825a3.61 3.61 0 0 0 -1.7248 3.0365 3.5132 3.5132 0 0 0 2.1379 3.2223 8.394 8.394 0 0 1 -1.0948 2.2618c-.6816.9812-1.3943 1.9623-2.4787 1.9623s-1.3633-.63-2.613-.63c-1.2187 0-1.6525.6507-2.644.6507s-1.6834-.9089-2.4787-2.0243a9.7842 9.7842 0 0 1 -1.6628-5.2776c0-3.0984 2.014-4.7405 3.9969-4.7405 1.0535 0 1.9314.6919 2.5924.6919.63 0 1.6112-.7333 2.8092-.7333a3.7579 3.7579 0 0 1 3.1604 1.5802zm-3.7284-2.8918a3.5615 3.5615 0 0 0 .8469-2.22 1.5388 1.5388 0 0 0 -.031-.32 3.5816 3.5816 0 0 0 -2.3445 1.2084 3.4629 3.4629 0 0 0 -.8779 2.2757 1.419 1.419 0 0 0 .031.2892 1.19 1.19 0 0 0 .2169.0202 3.0935 3.0935 0 0 0 2.1586-1.2535z"
      />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="apple-nav-blur sticky top-0 z-50 w-full border-b border-white/[0.08]">
        <nav
          className="mx-auto flex h-11 max-w-[1024px] items-center justify-between px-4 sm:px-6"
          aria-label="Global"
        >
          {/* Apple logo */}
          <a
            href="#"
            className="flex items-center text-[#f5f5f7] opacity-80 transition-opacity hover:opacity-100"
            aria-label="Apple"
          >
            <AppleLogo className="h-[18px] w-[14px]" />
          </a>

          {/* Desktop nav */}
          <ul className="hidden flex-1 items-center justify-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="rounded px-2 py-1 text-[12px] font-normal text-[#f5f5f7] opacity-80 transition-opacity hover:opacity-100"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Right icons */}
          <div className="flex items-center gap-1 text-[#f5f5f7]">
            <button
              className="rounded p-1.5 opacity-80 transition-opacity hover:opacity-100"
              aria-label="Search apple.com"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>
            <button
              className="rounded p-1.5 opacity-80 transition-opacity hover:opacity-100"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>
            {/* Mobile menu toggle */}
            <button
              className="rounded p-1.5 opacity-80 transition-opacity hover:opacity-100 md:hidden"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="apple-nav-blur absolute inset-0 overflow-y-auto">
            <div className="flex h-11 items-center justify-between px-4">
              <AppleLogo className="h-[18px] w-[14px] text-[#f5f5f7]" />
              <button
                className="p-1.5 text-[#f5f5f7] opacity-80"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </button>
            </div>
            <ul className="mt-2 px-4">
              {NAV_ITEMS.map((item) => (
                <li key={item} className="border-b border-white/[0.08]">
                  <a
                    href="#"
                    className="block py-3 text-[19px] font-medium text-[#f5f5f7]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
