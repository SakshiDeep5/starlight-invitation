import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { StarField, FloatingParticles } from "@/components/camp/StarField";
import { PawIcon, TeddyBear } from "@/components/camp/TeddyBear";
import { usePartyData } from "@/services/usePartyData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aria's Enchanted Storybook Invitation — Starlight Camp" },
      {
        name: "description",
        content:
          "Open the enchanted storybook and step into Aria's Teddy Bear Picnic & Starlight Camp third birthday celebration.",
      },
      { property: "og:title", content: "A Magical Journey Awaits — Aria's Storybook Invitation" },
      {
        property: "og:description",
        content: "A leather-bound fairytale storybook that opens into a starlit camp invitation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StorybookPage,
});

/** Synthesized paper-turn whoosh + magical chime — no audio assets required. */
function playOpeningSound(muted: boolean) {
  if (muted) return;
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    const now = ctx.currentTime;

    // paper turn: filtered noise burst
    const len = Math.floor(ctx.sampleRate * 0.7);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(2600, now + 0.6);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.22, now + 0.08);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    src.connect(bp).connect(ng).connect(ctx.destination);
    src.start(now);

    // magical chime arpeggio
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
      const t = now + 0.45 + i * 0.11;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1);
    });

    setTimeout(() => void ctx.close(), 2400);
  } catch {
    /* audio is a nice-to-have */
  }
}

function StorybookPage() {
  const navigate = useNavigate();
  const { data } = usePartyData();
  const bookRef = useRef<HTMLDivElement | null>(null);
  const [opening, setOpening] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      ".book-stage",
      { y: 70, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" },
    );
  }, []);

  // Foil reflection tilt following the cursor
  useEffect(() => {
    const el = bookRef.current;
    if (!el || opening) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        rotateY: px * 16,
        rotateX: -py * 14,
        duration: 0.6,
        ease: "power2.out",
        transformPerspective: 1200,
      });
      el.style.setProperty("--foil-x", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--foil-y", `${(py + 0.5) * 100}%`);
    };
    const onLeave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power2.out" });
    window.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [opening]);

  const open = useCallback(() => {
    if (opening) return;
    setOpening(true);
    playOpeningSound(muted);

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => navigate({ to: "/welcome" }),
    });

    tl.to(bookRef.current, { rotateX: 0, rotateY: 0, duration: 0.4 })
      .to(".book-glow", { opacity: 1, duration: 0.5 }, "<")
      // 1. Cinematic 3D cover turn
      .to(
        ".book-cover",
        { rotateY: -168, duration: 1.5, ease: "power2.inOut", transformOrigin: "0% 50%" },
        "-=0.2",
      )
      .to(".cover-shade", { opacity: 0.55, duration: 0.8 }, "<")
      .to(".inner-page", { opacity: 1, duration: 0.5 }, "-=1.1")
      // 2. Pop-up elements rise
      .fromTo(
        ".popup",
        { y: 60, opacity: 0, rotateX: 85, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "back.out(1.6)",
        },
        "-=0.8",
      )
      .fromTo(
        ".page-sparkle",
        { y: 0, opacity: 0, scale: 0.3 },
        {
          y: () => -110 - Math.random() * 150,
          x: () => (Math.random() - 0.5) * 240,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          stagger: 0.03,
          ease: "power1.out",
        },
        "-=0.7",
      )
      // 3. Inner text expands
      .fromTo(
        ".inner-text",
        { y: 24, opacity: 0, scale: 0.85, filter: "blur(8px)" },
        { y: -10, opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.9 },
        "-=0.9",
      )
      // 4. Sparkle wipe into the welcome page
      .to(".sparkle-wipe", { opacity: 1, duration: 0.35 }, "-=0.2")
      .fromTo(
        ".sparkle-wipe-inner",
        { xPercent: -110 },
        { xPercent: 0, duration: 0.85, ease: "power2.inOut" },
        "<",
      )
      .to(".book-stage", { scale: 1.3, opacity: 0, duration: 0.7, ease: "power2.in" }, "-=0.6");

    return () => tl.kill();
  }, [muted, navigate, opening]);

  return (
    <main className="night-scene relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-14 sm:py-20">
      <StarField count={90} />
      <FloatingParticles count={16} />

      {/* Crescent moon */}
      <svg
        aria-hidden
        viewBox="0 0 120 120"
        className="pointer-events-none absolute right-6 top-8 h-24 w-24 opacity-90 sm:right-16 sm:top-14 sm:h-32 sm:w-32"
      >
        <defs>
          <mask id="moon-mask">
            <rect width="120" height="120" fill="black" />
            <circle cx="60" cy="60" r="42" fill="white" />
            <circle cx="82" cy="46" r="38" fill="black" />
          </mask>
        </defs>
        <rect
          width="120"
          height="120"
          fill="oklch(0.95 0.11 95)"
          mask="url(#moon-mask)"
          style={{ filter: "drop-shadow(0 0 18px oklch(0.95 0.11 95 / 0.7))" }}
        />
      </svg>

      {/* Glowing wooden table */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.6 0.09 62 / 0.55), transparent 65%), linear-gradient(180deg, transparent, oklch(0.42 0.07 58 / 0.85))",
        }}
      />

      <div className="book-stage relative w-full max-w-2xl text-center">
        <p className="mb-6 font-display text-xs uppercase tracking-[0.35em] text-starlight/80 sm:mb-8 sm:text-sm">
          Once upon a starlit night
        </p>

        <div
          className="relative mx-auto w-full max-w-sm sm:max-w-md"
          style={{ perspective: "1500px", perspectiveOrigin: "50% 45%" }}
        >
          <div className="book-glow pointer-events-none absolute -inset-10 rounded-full bg-starlight/25 opacity-0 blur-3xl" />

          <motion.div
            ref={bookRef}
            animate={opening ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            <button
              type="button"
              onClick={open}
              aria-label="Open the enchanted storybook"
              className="group relative block w-full cursor-pointer select-none text-left"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Inner page (revealed) */}
              <div
                className="inner-page relative aspect-[3/4] w-full overflow-hidden rounded-r-2xl rounded-l-sm border border-black/10 opacity-0"
                style={{
                  background:
                    "linear-gradient(160deg, oklch(0.97 0.02 90), oklch(0.93 0.03 80) 70%, oklch(0.89 0.035 70))",
                  boxShadow: "inset 12px 0 24px -12px oklch(0 0 0 / 0.4)",
                }}
              >
                {/* pop-up scene */}
                <div
                  className="absolute inset-x-0 bottom-10 flex items-end justify-center gap-2"
                  style={{ perspective: "800px" }}
                >
                  <svg className="popup h-20 w-16 opacity-0 sm:h-24 sm:w-20" viewBox="0 0 80 100" aria-hidden>
                    <path d="M40 4 62 44H18z" fill="oklch(0.62 0.09 160)" />
                    <path d="M40 30 68 78H12z" fill="oklch(0.55 0.09 158)" />
                    <rect x="35" y="76" width="10" height="18" fill="oklch(0.45 0.06 60)" />
                  </svg>
                  <TeddyBear sleeping className="popup h-24 w-24 opacity-0 sm:h-28 sm:w-28" />
                  <svg className="popup h-16 w-14 opacity-0 sm:h-20 sm:w-16" viewBox="0 0 80 100" aria-hidden>
                    <path d="M40 10 60 48H20z" fill="oklch(0.6 0.09 165)" />
                    <path d="M40 34 66 82H14z" fill="oklch(0.52 0.08 158)" />
                    <rect x="36" y="80" width="8" height="14" fill="oklch(0.45 0.06 60)" />
                  </svg>
                </div>

                <svg
                  className="popup absolute left-1/2 top-10 h-20 w-20 -translate-x-1/2 opacity-0"
                  viewBox="0 0 120 120"
                  aria-hidden
                >
                  <mask id="popup-moon">
                    <rect width="120" height="120" fill="black" />
                    <circle cx="60" cy="60" r="44" fill="white" />
                    <circle cx="84" cy="44" r="40" fill="black" />
                  </mask>
                  <rect width="120" height="120" fill="oklch(0.88 0.12 92)" mask="url(#popup-moon)" />
                </svg>

                <div className="inner-text absolute inset-x-6 bottom-4 opacity-0">
                  <p className="font-display text-lg text-[oklch(0.42_0.09_300)] sm:text-2xl">
                    {data?.birthdayGirl.name ?? "Aria"} turns {data?.birthdayGirl.age ?? 3}
                  </p>
                  <p className="text-xs text-[oklch(0.5_0.05_290)] sm:text-sm">
                    Teddy Bear Picnic &amp; Starlight Camp
                  </p>
                </div>

                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-24">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span
                      key={i}
                      className="page-sparkle absolute left-1/2 h-1.5 w-1.5 rounded-full bg-starlight opacity-0"
                      style={{ boxShadow: "0 0 12px oklch(0.95 0.11 95 / 0.9)" }}
                    />
                  ))}
                </div>
              </div>

              {/* Leather cover */}
              <div
                className="book-cover absolute inset-0 overflow-hidden rounded-r-2xl rounded-l-sm border border-black/30"
                style={{
                  transformOrigin: "0% 50%",
                  transformStyle: "preserve-3d",
                  background:
                    "linear-gradient(150deg, oklch(0.42 0.08 30), oklch(0.32 0.07 25) 55%, oklch(0.25 0.05 22))",
                  boxShadow:
                    "inset 0 2px 12px oklch(1 0 0 / 0.12), 0 26px 60px -24px oklch(0 0 0 / 0.85)",
                }}
              >
                {/* leather grain */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "radial-gradient(oklch(1 0 0 / 0.18) 1px, transparent 1px), radial-gradient(oklch(0 0 0 / 0.25) 1px, transparent 1px)",
                    backgroundSize: "7px 7px, 11px 11px",
                    backgroundPosition: "0 0, 3px 4px",
                  }}
                />
                {/* spine */}
                <div
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-6"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.2 0.04 22), oklch(0.35 0.07 26) 60%, oklch(0.24 0.05 24))",
                  }}
                />
                {/* gold frame */}
                <div className="absolute inset-4 rounded-lg border border-[oklch(0.82_0.12_88_/_0.65)]" />
                <div className="absolute inset-6 rounded-md border border-[oklch(0.82_0.12_88_/_0.3)]" />

                {/* paw crest */}
                <div className="absolute inset-x-0 top-[16%] flex justify-center">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[oklch(0.85_0.12_88_/_0.7)] bg-[oklch(0.3_0.06_26)] sm:h-24 sm:w-24">
                    <PawIcon className="h-10 w-10 text-[oklch(0.88_0.13_88)] sm:h-12 sm:w-12" />
                    <span className="pointer-events-none absolute -inset-2 rounded-full opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 [background:oklch(0.9_0.14_90_/_0.55)]" />
                  </div>
                </div>

                {/* embossed lettering */}
                <p
                  className="absolute inset-x-6 top-[46%] text-center font-display text-2xl italic leading-tight sm:text-3xl"
                  style={{
                    background:
                      "linear-gradient(100deg, oklch(0.72 0.11 80), oklch(0.95 0.13 95) 45%, oklch(0.7 0.11 78))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    textShadow: "0 2px 3px oklch(0 0 0 / 0.5)",
                  }}
                >
                  A Magical Journey Awaits
                </p>

                <p className="absolute inset-x-0 bottom-8 text-center font-display text-[0.65rem] uppercase tracking-[0.32em] text-[oklch(0.82_0.1_86_/_0.8)]">
                  Tap to open
                </p>

                {/* foil reflection following the cursor */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-60 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--foil-x, 50%) var(--foil-y, 30%), oklch(0.95 0.1 95 / 0.35), transparent 55%)",
                  }}
                />
                {/* shimmering light beam on hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-y-10 -left-1/3 w-1/3 rotate-12 opacity-0 blur-md transition-all duration-700 group-hover:left-[110%] group-hover:opacity-80"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.98 0.08 95 / 0.75), transparent)",
                  }}
                />
                <div className="cover-shade pointer-events-none absolute inset-0 bg-black/0 opacity-0" />
              </div>
            </button>
          </motion.div>

          {/* table shadow */}
          <div
            aria-hidden
            className="mx-auto mt-6 h-6 w-3/4 rounded-full blur-2xl"
            style={{ background: "oklch(0 0 0 / 0.6)" }}
          />
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:mt-12">
          <motion.button
            type="button"
            onClick={open}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 font-display text-base italic tracking-wide text-primary-foreground shadow-[0_0_45px_oklch(0.72_0.14_315_/_0.6)] sm:px-8 sm:py-4 sm:text-lg"
          >
            <PawIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            Open the Storybook
          </motion.button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute storybook sounds" : "Mute storybook sounds"}
            className="glass-night inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-starlight/90"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {muted ? "Sounds off" : "Sounds on"}
          </button>

          <p className="text-sm text-white/60">
            A picnic among the pines, a camp beneath the stars.
          </p>
        </div>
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
