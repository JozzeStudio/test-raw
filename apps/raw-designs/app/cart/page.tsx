import type { Metadata } from "next";
import { Bag } from "@/components/v8/Bag";

export const metadata: Metadata = {
  title: "Bag",
};

export default function CartPage() {
  return <Bag />;
}
