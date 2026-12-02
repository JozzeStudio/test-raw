import type { Metadata } from "next";
import { ContactFooter } from "@/components/v8/ContactFooter";
import { V8Cursor } from "@/components/v8/Cursor";
import { V8Header } from "@/components/v8/Header";
import { getDictionary } from "@/lib/locale";
import "./v8.css";

// v8 preview: every page under /v8 shares the header, the contact footer and the styles.
// Lives beside the live v7 site; delete app/v8, components/v8, content/misprints.ts and public/media/v8 to remove it.
export const metadata: Metadata = {
  title: { default: "Preview v8", template: "%s (v8) | RAW Designs" },
  robots: { index: false, follow: false },
};

export default async function V8Layout({ children }: LayoutProps<"/v8">) {
  const { locale } = await getDictionary();
  return (
    <div className="v8">
      <V8Header locale={locale} />
      {children}
      <ContactFooter />
      <V8Cursor />
    </div>
  );
}
