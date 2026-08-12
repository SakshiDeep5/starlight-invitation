import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { StarField, FloatingParticles } from "@/components/camp/StarField";
import { PawIcon } from "@/components/camp/TeddyBear";
import { usePartyData } from "@/services/usePartyData";

/** Crisp metallic latch click + soft fairy chime — synthesized, no audio assets. */
function playOpeningSound() {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    const now = ctx.currentTime;

    // metallic latch snaps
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

    // fairy chime arpeggio
    [1046.5, 1318.5, 1568, 2093].forEach((freq, i) => {
      const t = now + 0.35 + i * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1);
    });

    setTimeout(() => void ctx.close(), 2600);
  } catch {
    /* audio is a nice-to-have */
  }
}

export function OpeningSection({ onOpened }: { onOpened: () => void }) {
  const { data } = usePartyData();
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [opening, setOpening] = useState(false);
  const [hover, setHover] = useState(false);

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
    playOpeningSound();

    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: onOpened });

    // Phase 1 — golden latch snap
    tl.to(".latch", {
      rotateX: -78,
      y: -4,
      duration: 0.26,
      stagger: 0.09,
      ease: "back.out(3.4)",
      transformOrigin: "50% 0%",
    })
      .to(".latch-glow", { opacity: 1, duration: 0.2 }, "<")
      .to(
        ".strap-tail",
        { scaleY: 0.15, opacity: 0.35, duration: 0.5, transformOrigin: "50% 0%" },
        "-=0.05",
      )
      .to(".strap", { rotateZ: (i: number) => (i % 2 ? 2.5 : -2.5), duration: 0.5 }, "<")
      // Phase 2 — lid rotates open backwards in 3D
      .to(".trunk-lid", { rotateX: -122, duration: 1.05, ease: "power2.inOut" }, "-=0.2")
      .to(".trunk-inner-glow", { opacity: 1, duration: 0.7 }, "-=0.85")
      // Phase 3 — golden light beams + pastel dust
      .fromTo(
        ".light-beam",
        { opacity: 0, scaleY: 0.2 },
        { opacity: 0.85, scaleY: 1, duration: 0.9, stagger: 0.05, transformOrigin: "50% 100%" },
        "-=0.7",
      )
      .fromTo(
        ".tissue",
        { y: 14, opacity: 0, scaleY: 0.6 },
        { y: -6, opacity: 1, scaleY: 1, duration: 0.6, stagger: 0.07 },
        "-=0.8",
      )
      .fromTo(
        ".burst-star",
        { y: 0, opacity: 0, scale: 0.4 },
        {
          y: () => -140 - Math.random() * 200,
          x: () => (Math.random() - 0.5) * 300,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          stagger: 0.035,
          ease: "power1.out",
        },
        "-=0.6",
      )
      // Phase 4 — invitation card floats out toward the viewer
      .fromTo(
        ".invite-card",
        { y: 30, opacity: 0, scale: 0.65, rotateX: 60, filter: "blur(12px)" },
        {
          y: -230,
          opacity: 1,
          scale: 1.05,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 1.25,
          ease: "power3.out",
        },
        "-=1",
      )
      .to(".invite-card", { rotateZ: 1.5, y: -248, duration: 0.6, ease: "sine.inOut" })
      // Golden sparkle wipe into the welcome section
      .to(".sparkle-wipe", { opacity: 1, duration: 0.35 }, "-=0.3")
      .fromTo(
        ".sparkle-wipe-inner",
        { xPercent: -110 },
        { xPercent: 0, duration: 0.8, ease: "power2.inOut" },
        "<",
      )
      .to(".trunk-stage", { scale: 1.35, opacity: 0, duration: 0.7, ease: "power2.in" }, "-=0.6");

    return () => tl.kill();
  }, [onOpened, opening]);

  return (
    <section
      id="opening"
      ref={scopeRef}
      className="night-scene relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16"
    >
      <StarField count={110} />
      <FloatingParticles count={18} />

      {/* ambient fog */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-24 h-48 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 100%, oklch(0.85 0.05 300 / 0.35), transparent 70%)",
        }}
      />

      {/* woodland grass + picnic blanket */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-60"
        style={{
          background:
            "linear-gradient(180deg, transparent, oklch(0.36 0.09 160 / 0.55) 45%, oklch(0.26 0.08 158 / 0.9))",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 h-24 w-[min(90vw,42rem)] -translate-x-1/2 rounded-[50%] opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.72 0.11 20 / 0.5) 0 12px, oklch(0.94 0.03 60 / 0.4) 12px 24px)",
          filter: "blur(1px)",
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
          {/* invitation card that rises out of the trunk */}
          <div
            className="invite-card glass-night pointer-events-none absolute inset-x-10 top-10 z-30 rounded-3xl p-6 opacity-0"
            style={{ transformStyle: "preserve-3d", boxShadow: "var(--shadow-glow)" }}
          >
            <p className="font-display text-xl text-starlight text-glow">
              {data?.birthdayGirl.name ?? "Aria"} turns {data?.birthdayGirl.age ?? 3}
            </p>
            <p className="mt-1 text-sm text-white/70">Teddy Bear Picnic &amp; Starlight Camp</p>
          </div>

          {/* golden light beams from inside the trunk */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 z-10 h-40">
            {[-28, -14, 0, 14, 28].map((deg) => (
              <span
                key={deg}
                className="light-beam absolute bottom-0 left-1/2 h-40 w-10 opacity-0"
                style={{
                  transform: `translateX(-50%) rotate(${deg}deg)`,
                  transformOrigin: "50% 100%",
                  background:
                    "linear-gradient(0deg, oklch(0.95 0.12 95 / 0.75), transparent 85%)",
                  filter: "blur(7px)",
                }}
              />
            ))}
          </div>

          {/* burst dust */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 z-20">
            {Array.from({ length: 22 }).map((_, i) => (
              <span
                key={i}
                className="burst-star absolute left-1/2 h-1.5 w-1.5 rounded-full opacity-0"
                style={{
                  background: ["oklch(0.95 0.09 95)", "oklch(0.9 0.07 320)", "oklch(0.93 0.07 200)"][
                    i % 3
                  ],
                  boxShadow: "0 0 12px oklch(0.95 0.11 95 / 0.9)",
                }}
              />
            ))}
          </div>

          {/* hover micro-sparkles escaping the lid crack */}
          {!opening &&
            hover &&
            Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                aria-hidden
                initial={{ opacity: 0, y: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 0], y: -60 - i * 4, scale: 1 }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.14 }}
                className="pointer-events-none absolute top-28 z-20 h-1.5 w-1.5 rounded-full bg-starlight"
                style={{ left: `${18 + i * 7}%`, boxShadow: "0 0 10px oklch(0.95 0.11 95)" }}
              />
            ))}

          {/* Trunk */}
          <button
            type="button"
            onClick={open}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            aria-label="Unlatch the picnic trunk to open the invitation"
            className="group relative block w-full cursor-pointer select-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Lid */}
            <div
              className="trunk-lid relative mx-auto h-28 w-full rounded-t-2xl border border-black/25"
              style={{
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
                background:
                  "linear-gradient(170deg, oklch(0.55 0.08 60), oklch(0.4 0.06 52) 60%, oklch(0.31 0.05 48))",
                backgroundBlendMode: "overlay",
                boxShadow:
                  "inset 0 6px 14px oklch(1 0 0 / 0.16), inset 0 -6px 18px oklch(0 0 0 / 0.5), 0 12px 26px oklch(0 0 0 / 0.5)",
              }}
            >
              {/* oak grain */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-t-2xl opacity-40"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(88deg, oklch(0 0 0 / 0.2) 0 1px, transparent 1px 9px), repeating-linear-gradient(2deg, oklch(1 0 0 / 0.07) 0 1px, transparent 1px 17px)",
                }}
              />
              <div
                className="absolute inset-x-4 top-4 h-1 rounded-full opacity-80"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.84 0.09 45), transparent)",
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-2"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.75 0.09 50), oklch(0.9 0.07 60), oklch(0.7 0.09 45))",
                }}
              />
              <div className="pointer-events-none absolute inset-x-6 -bottom-1 h-2 rounded-full bg-starlight opacity-0 blur-[3px] transition-opacity duration-500 group-hover:opacity-90" />
              <div className="pointer-events-none absolute inset-x-10 -bottom-8 h-10 bg-starlight/40 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* Body */}
            <div
              className="relative mx-auto h-40 w-full rounded-b-2xl border border-black/30"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.47 0.07 56), oklch(0.35 0.055 50) 70%, oklch(0.27 0.045 46))",
                boxShadow: "0 30px 50px -20px oklch(0 0 0 / 0.75)",
              }}
            >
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

              {/* walnut grain */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-b-2xl opacity-40"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, oklch(0 0 0 / 0.28) 0 1px, transparent 1px 26px), repeating-linear-gradient(178deg, oklch(1 0 0 / 0.06) 0 1px, transparent 1px 13px)",
                }}
              />

              {/* dark leather corner caps */}
              {[
                "left-0 bottom-0 rounded-bl-2xl",
                "right-0 bottom-0 rounded-br-2xl",
                "left-0 top-0",
                "right-0 top-0",
              ].map((pos) => (
                <span
                  key={pos}
                  aria-hidden
                  className={`absolute h-10 w-10 ${pos}`}
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.3 0.04 42), oklch(0.2 0.03 38))",
                    boxShadow: "inset 0 0 6px oklch(0 0 0 / 0.6)",
                    opacity: 0.9,
                  }}
                />
              ))}

              {/* leather straps + gold latches */}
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
                        "linear-gradient(90deg, oklch(0.28 0.04 42), oklch(0.42 0.06 46) 40%, oklch(0.24 0.035 40))",
                      boxShadow: "0 2px 6px oklch(0 0 0 / 0.55)",
                    }}
                  />
                  <div
                    className="strap-tail absolute -bottom-8 left-1/2 h-10 w-7 -translate-x-1/2 rounded-b-sm"
                    style={{ background: "oklch(0.3 0.04 42)" }}
                  />
                  <div
                    className="latch absolute left-1/2 top-[43%] h-9 w-11 -translate-x-1/2 rounded-md border"
                    style={{
                      borderColor: "oklch(0.75 0.1 85 / 0.75)",
                      background:
                        "linear-gradient(160deg, oklch(0.96 0.1 95), oklch(0.78 0.13 80) 45%, oklch(0.58 0.11 68) 75%, oklch(0.88 0.1 88))",
                      transformStyle: "preserve-3d",
                      boxShadow: "0 2px 8px oklch(0 0 0 / 0.5)",
                    }}
                  >
                    <span className="absolute inset-x-2 top-1.5 h-1 rounded-full bg-white/70" />
                    <span
                      className={`latch-glow absolute -inset-2 rounded-lg opacity-0 blur-md transition-opacity duration-500 ${
                        opening ? "" : "group-hover:opacity-100"
                      }`}
                      style={{ background: "oklch(0.9 0.14 90 / 0.8)" }}
                      aria-hidden
                      data-latch-index={i}
                    />
                  </div>
                </div>
              ))}
            </div>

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
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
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

      <div aria-hidden className="sparkle-wipe pointer-events-none fixed inset-0 z-50 opacity-0">
        <div
          className="sparkle-wipe-inner h-full w-[130%]"
          style={{
            background:
              "linear-gradient(100deg, transparent 0%, oklch(0.95 0.11 95 / 0.85) 35%, oklch(0.99 0.06 95) 55%, oklch(0.95 0.11 95 / 0.85) 70%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}
