import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { StarField } from "@/components/camp/StarField";
import { PawIcon } from "@/components/camp/TeddyBear";
import { usePartyData } from "@/services/usePartyData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aria's Teddy Bear Picnic & Starlight Camp Invitation" },
      {
        name: "description",
        content:
          "Open the wax-sealed envelope and join Aria's Teddy Bear Picnic & Starlight Camp third birthday celebration.",
      },
      { property: "og:title", content: "Aria's Teddy Bear Picnic & Starlight Camp" },
      {
        property: "og:description",
        content: "A magical storybook invitation under the stars. Tap the paw seal to open.",
      },
    ],
  }),
  component: EnvelopePage,
});

function EnvelopePage() {
  const navigate = useNavigate();
  const { data } = usePartyData();
  const flapRef = useRef<SVGGElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      ".envelope-stage",
      { y: 40, opacity: 0, scale: 0.94 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
    );
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    const tl = gsap.timeline({
      onComplete: () => navigate({ to: "/welcome" }),
    });
    tl.to(".seal", { scale: 1.25, rotate: 20, duration: 0.3, ease: "back.out(2)" })
      .to(".seal", { scale: 0, opacity: 0, duration: 0.35 })
      .to(flapRef.current, { rotateX: -170, duration: 0.9, ease: "power2.inOut" }, "-=0.1")
      .fromTo(
        cardRef.current,
        { y: 0, opacity: 0, scale: 0.9 },
        { y: -120, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
        "-=0.4",
      )
      .to(".envelope-stage", { scale: 1.6, opacity: 0, duration: 0.8, ease: "power2.in" }, "+=0.4");
  };

  return (
    <main className="night-scene relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <StarField count={90} />
      <div
        aria-hidden
        className="animate-float-soft absolute right-8 top-10 h-24 w-24 rounded-full bg-starlight/80 shadow-[0_0_70px_20px_oklch(0.95_0.1_95_/_0.35)]"
        style={{ clipPath: "circle(50% at 65% 50%)" }}
      />

      <div className="envelope-stage relative w-full max-w-xl text-center">
        <p className="mb-6 font-display text-sm uppercase tracking-[0.35em] text-starlight/80">
          You are invited
        </p>

        <div className="relative mx-auto" style={{ perspective: "1200px" }}>
          <div
            ref={cardRef}
            className="glass-night absolute inset-x-8 top-4 rounded-2xl p-5 opacity-0"
          >
            <p className="font-display text-lg text-starlight">
              {data?.birthdayGirl.name ?? "Aria"} turns {data?.birthdayGirl.age ?? 3}
            </p>
            <p className="text-sm text-white/70">Teddy Bear Picnic & Starlight Camp</p>
          </div>

          <svg viewBox="0 0 400 260" className="relative mx-auto w-full drop-shadow-2xl">
            <rect x="20" y="60" width="360" height="180" rx="18" fill="oklch(0.94 0.045 65)" />
            <path d="M20 240 L200 140 L380 240 Z" fill="oklch(0.9 0.05 60)" />
            <g ref={flapRef} style={{ transformOrigin: "200px 60px", transformBox: "fill-box" }}>
              <path d="M20 60 L200 170 L380 60 Z" fill="oklch(0.88 0.055 55)" />
            </g>
            <g className="animate-twinkle" opacity="0.8">
              <circle cx="70" cy="215" r="3" fill="oklch(0.85 0.1 95)" />
              <circle cx="330" cy="205" r="3" fill="oklch(0.85 0.1 95)" />
            </g>
          </svg>

          <button
            type="button"
            onClick={open}
            aria-label="Open the invitation"
            className="seal absolute left-1/2 top-[58%] z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_oklch(0.72_0.14_315_/_0.7)] transition-transform hover:scale-105 active:scale-95"
          >
            <PawIcon className="h-12 w-12" />
          </button>
        </div>

        <p className="mt-10 font-display text-xl text-white/90">
          Tap the paw seal to open the envelope
        </p>
        <p className="mt-2 text-sm text-white/60">
          A picnic among the pines, a camp beneath the stars.
        </p>
      </div>
    </main>
  );
}
