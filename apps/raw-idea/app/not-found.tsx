import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-ground py-[clamp(64px,10vw,160px)]">
      <div className="frame">
        <div className="slip-cut mx-auto max-w-[640px] bg-surface">
          <div className="p-8 md:p-12">
            <h1 className="text-title">This part isn&apos;t on file</h1>
            <p className="mt-6">The page you asked for doesn&apos;t exist, or it moved.</p>
            <div className="mt-8">
              <ButtonLink href="/">Back to the start</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
