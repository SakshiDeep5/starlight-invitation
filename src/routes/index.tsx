import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { StarField, FloatingParticles } from "@/components/camp/StarField";
import { PawIcon } from "@/components/camp/TeddyBear";
import { usePartyData } from "@/services/usePartyData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aria's Teddy Bear Picnic & Starlight Camp Invitation" },
      {
        name: "description",
        content:
          "Unlatch the vintage picnic trunk and join Aria's Teddy Bear Picnic & Starlight Camp third birthday celebration.",
      },
      { property: "og:title", content: "Aria's Teddy Bear Picnic & Starlight Camp" },
      {
        property: "og:description",
        content: "A 3D vintage picnic trunk unboxing invitation under the stars.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrunkPage,
});

/** Crisp metallic latch click — synthesized so no audio asset is needed. */
function playLatchClick() {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    const now = ctx.currentTime;
    [1850, 2600].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      gain.gain.setValueAtTime(0.0001, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.09 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.2);
    });
    setTimeout(() => void ctx.close(), 900);
  } catch {
    /* audio is a nice-to-have */
  }
}

function TrunkPage() {
  const navigate = useNavigate();
  const { data } = usePartyData();
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      ".trunk-stage",
      { y: 60, opacity: 0, scale: 0.92 },
      { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" },
    );
  }, []);

  const open = useCallback(() => {
    if (opening) return;
    setOpening(true);
    playLatchClick();

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => navigate({ to: "/welcome" }),
    });

    // 1. Latches snap open
    tl.to(".latch", {
      rotateX: -75,
      y: -4,
      duration: 0.28,
      stagger: 0.08,
      ease: "back.out(3)",
      transformOrigin: "50% 0%",
    })
      .to(".latch-glow", { opacity: 1, duration: 0.2 }, "<")
      // 2. Leather straps unbuckle
      .to(
        ".strap-tail",
        { scaleY: 0.15, opacity: 0.35, duration: 0.5, transformOrigin: "50% 0%" },
        "-=0.05",
      )
      .to(".strap", { rotateZ: (i) => (i % 2 ? 2.5 : -2.5), duration: 0.5 }, "<")
      // 3. Lid opens upward in 3D
      .to(".trunk-lid", { rotateX: -118, duration: 1.05, ease: "power2.inOut" }, "-=0.2")
      .to(".trunk-inner-glow", { opacity: 1, duration: 0.7 }, "-=0.8")
      .fromTo(
        ".tissue",
        { y: 14, opacity: 0, scaleY: 0.6 },
        { y: -6, opacity: 1, scaleY: 1, duration: 0.6, stagger: 0.07 },
        "-=0.7",
      )
      .fromTo(
        ".burst-star",
        { y: 0, opacity: 0, scale: 0.4 },
        {
          y: () => -120 - Math.random() * 160,
          x: () => (Math.random() - 0.5) * 260,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          stagger: 0.04,
          ease: "power1.out",
        },
        "-=0.5",
      )
      // 4. Invitation card elevates out with depth-of-field tilt
      .fromTo(
        ".invite-card",
        { y: 30, opacity: 0, scale: 0.7, rotateX: 55, filter: "blur(10px)" },
        {
          y: -230,
          opacity: 1,
          scale: 1,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power3.out",
        },
        "-=1",
      )
      .to(".invite-card", { rotateZ: 1.5, y: -245, duration: 0.6, ease: "sine.inOut" })
      // 5. Golden sparkle wipe
      .to(".sparkle-wipe", { opacity: 1, duration: 0.35 }, "-=0.3")
      .fromTo(
        ".sparkle-wipe-inner",
        { xPercent: -110 },
        { xPercent: 0, duration: 0.8, ease: "power2.inOut" },
        "<",
      )
      .to(".trunk-stage", { scale: 1.35, opacity: 0, duration: 0.7, ease: "power2.in" }, "-=0.6");

    return () => tl.kill();
  }, [navigate, opening]);

  return (
    <main
      ref={scopeRef}
      className="night-scene relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16"
    >
      <StarField count={90} />
      <FloatingParticles count={16} />

      {/* Starry grass surface */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
        style={{
          background:
            "linear-gradient(180deg, transparent, oklch(0.36 0.09 160 / 0.55) 45%, oklch(0.28 0.08 158 / 0.85))",
        }}
      />

      <div className="trunk-stage relative w-full max-w-2xl text-center">
        <p className="mb-8 font-display text-sm uppercase tracking-[0.35em] text-starlight/80">
          You are invited
        </p>

        <div
          className="relative mx-auto w-full max-w-md"
          style={{ perspective: "1400px", perspectiveOrigin: "50% 40%" }}
        >
          {/* Invitation card that rises from the trunk */}
          <div
            className="invite-card glass-night pointer-events-none absolute inset-x-10 top-10 z-20 rounded-3xl p-6 opacity-0"
            style={{ transformStyle: "preserve-3d", boxShadow: "var(--shadow-glow)" }}
          >
            <p className="font-display text-xl text-starlight text-glow">
              {data?.birthdayGirl.name ?? "Aria"} turns {data?.birthdayGirl.age ?? 3}
            </p>
            <p className="mt-1 text-sm text-white/70">Teddy Bear Picnic &amp; Starlight Camp</p>
          </div>

          {/* Star burst particles */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 z-10">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="burst-star absolute left-1/2 h-1.5 w-1.5 rounded-full bg-starlight opacity-0"
                style={{ boxShadow: "0 0 12px oklch(0.95 0.11 95 / 0.9)" }}
              />
            ))}
          </div>

          {/* Trunk */}
          <button
            type="button"
            onClick={open}
            aria-label="Unlatch the picnic trunk to open the invitation"
            className="group relative block w-full cursor-pointer select-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Lid */}
            <div
              className="trunk-lid relative mx-auto h-28 w-full rounded-t-2xl border border-black/20"
              style={{
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
                background:
                  "linear-gradient(170deg, oklch(0.58 0.075 62), oklch(0.44 0.065 55) 60%, oklch(0.36 0.05 50))",
                boxShadow: "inset 0 6px 14px oklch(1 0 0 / 0.14), 0 10px 24px oklch(0 0 0 / 0.45)",
              }}
            >
              {/* rose-gold trim */}
              <div
                className="absolute inset-x-4 top-4 h-1 rounded-full opacity-70"
                style={{ background: "linear-gradient(90deg, transparent, oklch(0.82 0.09 45), transparent)" }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-2"
                style={{ background: "linear-gradient(90deg, oklch(0.75 0.09 50), oklch(0.88 0.06 60), oklch(0.7 0.09 45))" }}
              />
              {/* starlight seeping through the lid crack on hover */}
              <div className="pointer-events-none absolute inset-x-6 -bottom-1 h-2 rounded-full bg-starlight opacity-0 blur-[3px] transition-opacity duration-500 group-hover:opacity-90" />
              <div className="pointer-events-none absolute inset-x-10 -bottom-8 h-10 bg-starlight/40 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* Body */}
            <div
              className="relative mx-auto h-40 w-full rounded-b-2xl border border-black/25"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.5 0.07 58), oklch(0.38 0.055 52) 70%, oklch(0.3 0.045 48))",
                boxShadow: "0 30px 50px -20px oklch(0 0 0 / 0.7)",
              }}
            >
              {/* inner glow + tissue paper */}
              <div className="trunk-inner-glow pointer-events-none absolute inset-x-3 top-1 h-16 rounded-b-xl bg-starlight/50 opacity-0 blur-lg" />
              <div className="absolute inset-x-6 top-1 flex justify-center gap-2">
                {["oklch(0.93 0.045 305)", "oklch(0.94 0.045 65)", "oklch(0.95 0.055 155)"].map(
                  (c) => (
                    <span
                      key={c}
                      className="tissue h-8 w-14 rounded-t-full opacity-0"
                      style={{ background: c, filter: "blur(0.3px)" }}
                    />
                  ),
                )}
              </div>

              {/* wood slats */}
              <div className="pointer-events-none absolute inset-0 rounded-b-2xl opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, oklch(0 0 0 / 0.25) 0 1px, transparent 1px 26px)",
                }}
              />

              {/* leather straps */}
              {[28, 72].map((left, i) => (
                <div
                  key={left}
                  className="strap absolute -top-28 h-64 w-9"
                  style={{ left: `${left}%`, transform: "translateX(-50%)" }}
                >
                  <div
                    className="h-full w-full rounded-sm"
                    style={{
                      background:
                        "linear-gradient(90deg, oklch(0.34 0.05 45), oklch(0.46 0.07 48) 40%, oklch(0.3 0.045 42))",
                      boxShadow: "0 2px 6px oklch(0 0 0 / 0.5)",
                    }}
                  />
                  <div
                    className="strap-tail absolute -bottom-8 left-1/2 h-10 w-7 -translate-x-1/2 rounded-b-sm"
                    style={{ background: "oklch(0.36 0.05 45)" }}
                  />
                  {/* gold latch */}
                  <div
                    className="latch absolute left-1/2 top-[43%] h-9 w-11 -translate-x-1/2 rounded-md border"
                    style={{
                      borderColor: "oklch(0.75 0.1 85 / 0.7)",
                      background:
                        "linear-gradient(160deg, oklch(0.93 0.11 92), oklch(0.76 0.13 78) 55%, oklch(0.6 0.11 70))",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <span className="absolute inset-x-2 top-1.5 h-1 rounded-full bg-white/60" />
                    <span
                      className={`latch-glow absolute -inset-2 rounded-lg opacity-0 blur-md transition-opacity duration-500 ${
                        opening ? "" : "group-hover:opacity-100"
                      }`}
                      style={{ background: "oklch(0.9 0.14 90 / 0.75)" }}
                      aria-hidden
                      data-latch-index={i}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* ground shadow */}
            <div
              aria-hidden
              className="mx-auto mt-3 h-6 w-3/4 rounded-full blur-xl"
              style={{ background: "oklch(0 0 0 / 0.55)" }}
            />
          </button>
        </div>

        <motion.button
          type="button"
          onClick={open}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-lg italic tracking-wide text-primary-foreground shadow-[0_0_45px_oklch(0.72_0.14_315_/_0.6)]"
        >
          <PawIcon className="h-6 w-6" />
          Unlock the Camp Magic
        </motion.button>

        <p className="mt-4 text-sm text-white/60">
          A picnic among the pines, a camp beneath the stars.
        </p>
      </div>

      {/* Golden sparkle wipe */}
      <div aria-hidden className="sparkle-wipe pointer-events-none fixed inset-0 z-50 opacity-0">
        <div
          className="sparkle-wipe-inner h-full w-[130%]"
          style={{
            background:
              "linear-gradient(100deg, transparent 0%, oklch(0.95 0.11 95 / 0.85) 35%, oklch(0.99 0.06 95) 55%, oklch(0.95 0.11 95 / 0.85) 70%, transparent 100%)",
          }}
        />
      </div>
    </main>
  );
}
