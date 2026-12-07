import type { Metadata } from "next";
import { Manrope, Pinyon_Script } from "next/font/google";
import localFont from "next/font/local";
import { CompassCursor } from "@/components/CompassCursor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getDictionary } from "@/lib/locale";
import { PrototypeLabel } from "@raw/ui";
import "./globals.css";

// Waterlijn: the Tanaruz display face (from public/media/fonts/Waterlijn-v2.4.zip). Display only;
// running text is Manrope.
const waterlijn = localFont({
  src: "../public/media/fonts/waterlijn/Waterlijn-Regular.woff2",
  weight: "400",
  variable: "--font-waterlijn",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
// Script, for the one word under a class name ("class" under RIVIER). Never for running text.
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon" });

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return {
    title: { default: dict.meta.title, template: "%s | Tanaruz" },
    description: dict.meta.description,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dict } = await getDictionary();

  return (
    <html lang={locale} className={`${waterlijn.variable} ${manrope.variable} ${script.variable}`}>
      <body className="antialiased">
        <SiteHeader locale={locale} dict={dict} />
        <main>{children}</main>
        <SiteFooter dict={dict} />
        <CompassCursor />
        <PrototypeLabel />
      </body>
    </html>
  );
}
