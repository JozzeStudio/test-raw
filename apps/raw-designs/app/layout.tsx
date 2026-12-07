import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import localFont from "next/font/local";
import { ContactFooter } from "@/components/v8/ContactFooter";
import { V8Cursor } from "@/components/v8/Cursor";
import { V8Header } from "@/components/v8/Header";
import { CartProvider } from "@/context/CartContext";
import { getLocale } from "@/lib/locale";
import { PrototypeLabel } from "@raw/ui";
import "./globals.css";
import "./v8.css";

// RAW Designs (v8): product-centric, neon green; the idea is human and the machine prints it.
// Every page shares the header, the contact footer, the pointer and the styles in v8.css.

// Opbouw: the brand display face, with Manrope for running text (display only, Layered once per page at 60px+).
const opbouw = localFont({
  src: [
    { path: "../public/media/fonts/opbouw/Opbouw-Thin.woff2", weight: "100", style: "normal" },
    { path: "../public/media/fonts/opbouw/Opbouw-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/media/fonts/opbouw/Opbouw-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-opbouw",
  display: "swap",
});
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: {
    default: "RAW Designs | 3D-printed furniture and decor",
    template: "%s | RAW Designs",
  },
  description:
    "3D-printed furniture and decoration, designed in-house for people whose taste doesn't fit a stereotype.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${archivo.variable} ${opbouw.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <CartProvider>
          <div className="v8">
            <V8Header locale={locale} />
            <main>{children}</main>
            <ContactFooter />
            <V8Cursor />
          </div>
        </CartProvider>
        <PrototypeLabel />
      </body>
    </html>
  );
}
