import type { Metadata } from "next";
import { Anton, Archivo, Bricolage_Grotesque, DM_Serif_Display, Manrope, Space_Mono } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartProvider } from "@/context/CartContext";
import { getDictionary } from "@/lib/locale";
import "./globals.css";
import "./chapters.css";

// Placeholder type. Swap for the brand fonts in public/media/fonts via next/font/local.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], variable: "--font-bricolage" });
const dmSerif = DM_Serif_Display({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-dm-serif" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
// v8 preview: one family for the condensed headlines and the running text.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
// Opbouw: the brand display face (from rawdesignsfont.zip), with Manrope, its house font for running text.
// Used by the v8 preview only; rules in the usage guide (display only, Layered once per page at 60px+).
const opbouw = localFont({
  src: [
    { path: "../public/media/fonts/opbouw/Opbouw-Thin.woff2", weight: "100", style: "normal" },
    { path: "../public/media/fonts/opbouw/Opbouw-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/media/fonts/opbouw/Opbouw-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-opbouw",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });

export const metadata: Metadata = {
  title: {
    default: "RAW Designs | Design that doesn't fit in a box",
    template: "%s | RAW Designs",
  },
  description:
    "3D-printed furniture and decoration, designed in-house for people whose taste doesn't fit a stereotype.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dict } = await getDictionary();

  return (
    <html
      lang={locale}
      className={`${anton.variable} ${bricolage.variable} ${dmSerif.variable} ${spaceMono.variable} ${archivo.variable} ${opbouw.variable} ${manrope.variable}`}
    >
      <body className="antialiased">
        <CartProvider>
          <SiteHeader locale={locale} dict={dict} />
          <main>{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
