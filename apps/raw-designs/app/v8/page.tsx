import { V8Opener } from "@/components/v8/Opener";
import { OutsideBox } from "@/components/v8/OutsideBox";
import { Roulette } from "@/components/v8/Roulette";

// v8 preview of the homepage: product-centric tech, neon green, the idea is human and the machine prints it.
// Header, footer and styles come from app/v8/layout.tsx.
export default function PreviewV8() {
  return (
    <>
      {/* The hand-and-arm scroll hero (components/v8/Hero.tsx) is set aside for now; put <V8Hero /> back here to restore it. */}
      <V8Opener />
      <OutsideBox />
      <Roulette />
    </>
  );
}
