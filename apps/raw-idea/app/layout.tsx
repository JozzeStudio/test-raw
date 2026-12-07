import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import { CursorBall } from "@/components/CursorBall";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { QuoteProvider } from "@/context/quote";
import { PrototypeLabel } from "@raw/ui";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

// Kraal v1.0, the RAW Idea display face. Source: public/media/fonts/Kraal-v1.0.
const kraal = localFont({
  src: "../public/media/fonts/Kraal-v1.0/Kraal-Regular.woff2",
  variable: "--font-kraal",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RAW Idea | Your idea, printed full size",
    template: "%s | RAW Idea",
  },
  icons: { icon: "/media/logo/raw-idea-icon.png" },
  description:
    "We engineer and 3D-print large parts for individuals, entrepreneurs, companies and institutions. Prototype or final product. Get your quotation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${kraal.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks script as running so entrances can start hidden; without it everything shows. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="antialiased">
        <QuoteProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <RevealObserver />
          <CursorBall />
        </QuoteProvider>
        <PrototypeLabel />
      </body>
    </html>
  );
}
