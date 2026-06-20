import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Apple",
  description:
    "Discover the innovative world of Apple and shop everything iPhone, iPad, Apple Watch, Mac, and Apple TV, plus explore accessories, entertainment, and expert device support.",
  keywords: [
    "Apple",
    "iPhone",
    "iPad",
    "Mac",
    "Apple Watch",
    "AirPods",
    "Apple TV",
    "Accessories",
  ],
  authors: [{ name: "Apple Inc." }],
  icons: {
    icon: "/apple-favicon.svg",
  },
  openGraph: {
    title: "Apple",
    description:
      "Discover the innovative world of Apple and shop everything iPhone, iPad, Apple Watch, Mac, and Apple TV.",
    siteName: "Apple",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
