import type { Metadata } from "next";
import { BagView } from "@/components/chapters/BagView";

export const metadata: Metadata = {
  title: "Bag",
};

export default function CartPage() {
  return (
    <div className="chapters">
      <BagView />
    </div>
  );
}
