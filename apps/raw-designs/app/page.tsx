import { V8Opener } from "@/components/v8/Opener";
import { OutsideBox } from "@/components/v8/OutsideBox";
import { Roulette } from "@/components/v8/Roulette";

// The homepage: product-centric tech, neon green, the idea is human and the machine prints it.
// Header, footer and styles come from app/layout.tsx.
export default function Home() {
  return (
    <>
      {/* The hand-and-arm scroll hero (components/v8/Hero.tsx) is set aside for now; put <V8Hero /> back here to restore it. */}
      <V8Opener />
      <OutsideBox />
      <Roulette />
    </>
  );
}
