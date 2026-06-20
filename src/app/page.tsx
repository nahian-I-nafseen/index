import Navbar from "@/components/apple/navbar";
import Footer from "@/components/apple/footer";
import HeroSection from "@/components/apple/hero-section";
import ProductCard from "@/components/apple/product-card";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero — iPhone 16 Pro */}
        <HeroSection
          eyebrow="New"
          headline="iPhone 16 Pro"
          subhead="Built for Apple Intelligence."
          primaryLink={{ label: "Learn more", href: "#" }}
          secondaryLink={{ label: "Buy", href: "#" }}
          image="/iphone-16-pro.png"
          imageAlt="iPhone 16 Pro in titanium finish"
          theme="dark"
          imageClassName="drop-shadow-2xl"
        />

        {/* Hero — iPhone 16 */}
        <div className="mt-3 sm:mt-3">
          <HeroSection
            eyebrow="New"
            headline="iPhone 16"
            subhead="Built for Apple Intelligence."
            primaryLink={{ label: "Learn more", href: "#" }}
            secondaryLink={{ label: "Buy", href: "#" }}
            image="/iphone-16.png"
            imageAlt="iPhone 16 in ultramarine"
            theme="light"
          />
        </div>

        {/* Hero — MacBook Pro */}
        <div className="mt-3 sm:mt-3">
          <HeroSection
            headline="MacBook Pro"
            subhead="A work of smart."
            primaryLink={{ label: "Learn more", href: "#" }}
            secondaryLink={{ label: "Buy", href: "#" }}
            image="/macbook-pro.png"
            imageAlt="MacBook Pro in space black"
            theme="dark"
            imageClassName="drop-shadow-2xl"
          />
        </div>

        {/* Hero — Apple Watch */}
        <div className="mt-3 sm:mt-3">
          <HeroSection
            headline="Watch"
            subhead="Series 10. Thinstant classic."
            primaryLink={{ label: "Learn more", href: "#" }}
            secondaryLink={{ label: "Buy", href: "#" }}
            image="/apple-watch.png"
            imageAlt="Apple Watch Series 10"
            theme="light"
          />
        </div>

        {/* Two-column grid row 1 */}
        <div className="mt-3 grid grid-cols-1 gap-3 px-0 sm:gap-3 md:grid-cols-2">
          <ProductCard
            headline="AirPods Pro 2"
            subhead="A breakthrough in sound."
            primaryLink={{ label: "Learn more", href: "#" }}
            secondaryLink={{ label: "Buy", href: "#" }}
            image="/airpods-pro.png"
            imageAlt="AirPods Pro 2"
            theme="light"
          />
          <ProductCard
            headline="iPad Pro"
            subhead="Unbelievably thin. Incredibly powerful."
            primaryLink={{ label: "Learn more", href: "#" }}
            secondaryLink={{ label: "Buy", href: "#" }}
            image="/ipad-pro.png"
            imageAlt="iPad Pro"
            theme="dark"
          />
        </div>

        {/* Two-column grid row 2 */}
        <div className="mt-3 grid grid-cols-1 gap-3 px-0 sm:gap-3 md:grid-cols-2">
          <ProductCard
            eyebrow="New"
            headline="Apple Vision Pro"
            subhead="Welcome to spatial computing."
            primaryLink={{ label: "Learn more", href: "#" }}
            secondaryLink={{ label: "Buy", href: "#" }}
            image="/vision-pro.png"
            imageAlt="Apple Vision Pro"
            theme="dark"
          />
          <ProductCard
            headline="Apple Trade In"
            subhead="Upgrade and save. It's a win-win."
            primaryLink={{ label: "Trade in your device", href: "#" }}
            image="/trade-in.png"
            imageAlt="Apple Trade In"
            theme="light"
          />
        </div>

        {/* Promo strip — Apple Card */}
        <section className="mt-3 bg-[#f5f5f7]">
          <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 px-6 py-12 text-center sm:flex-row sm:justify-center sm:text-left md:py-16">
            <div className="flex items-center gap-4">
              {/* Apple Card visual */}
              <div className="relative h-[60px] w-[90px] shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-white to-[#f0f0f2] shadow-md ring-1 ring-black/5">
                <div className="absolute left-2 top-2 h-4 w-6 rounded-sm bg-gradient-to-br from-[#c6a15b] to-[#8a6d3b]" />
                <div className="absolute bottom-2 left-2 text-[7px] font-semibold tracking-tight text-[#1d1d1f]">
                  Apple Card
                </div>
              </div>
            </div>
            <div className="max-w-md">
              <p className="text-[19px] font-semibold tracking-tight text-[#1d1d1f] sm:text-[21px]">
                Get up to 3% Daily Cash back with Apple Card.
              </p>
              <p className="mt-1 text-[14px] text-[#6e6e73]">
                And pay over 12 months, interest-free when you choose to check
                out with Apple Card Monthly Installments.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="#"
                  className="apple-link text-[15px]"
                >
                  Learn more
                </a>
                <a
                  href="#"
                  className="apple-link text-[15px]"
                >
                  Apply now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Promo strip — Apple TV+ */}
        <section className="mt-3 bg-black text-[#f5f5f7]">
          <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 px-6 py-12 text-center md:py-16">
            <p className="text-[17px] font-semibold tracking-tight">
              Apple TV+
            </p>
            <p className="max-w-xl text-[28px] font-semibold tracking-tight sm:text-[40px]">
              Stream original stories from the world's best minds.
            </p>
            <p className="max-w-xl text-[17px] text-[#86868b]">
              Try it free for 7 days.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <a
                href="#"
                className="rounded-full bg-[#2997ff] px-5 py-2 text-[15px] text-white transition hover:bg-[#147ce5]"
              >
                Stream now
              </a>
              <a
                href="#"
                className="apple-link apple-link-light text-[15px]"
              >
                Learn more
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
