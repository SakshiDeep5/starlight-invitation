import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { CalendarHeart, Clock, MapPin } from "lucide-react";
import { FloatingParticles, StarField } from "@/components/camp/StarField";
import { usePartyData } from "@/services/usePartyData";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome to Aria's Starlight Camp — Party Details" },
      {
        name: "description",
        content:
          "Date, time and venue for Aria's third birthday Teddy Bear Picnic & Starlight Camp.",
      },
      { property: "og:title", content: "Welcome to Aria's Starlight Camp" },
      { property: "og:description", content: "October 15, 2026 at Starlight Glade, Central Park." },
    ],
  }),
  component: WelcomePage,
});

function FairyLights({ side }: { side: "left" | "right" }) {
  const bulbs = Array.from({ length: 7 });
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 90"
      className={`pointer-events-none absolute top-0 h-20 w-40 opacity-90 sm:h-28 sm:w-64 ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <path d="M0 6 Q60 70 200 26" fill="none" stroke="oklch(0.62 0.05 300 / 0.5)" strokeWidth="2" />
      {bulbs.map((_, i) => {
        const t = (i + 1) / (bulbs.length + 1);
        const x = 200 * t;
        const y = 6 * (1 - t) ** 2 + 70 * 2 * t * (1 - t) + 26 * t ** 2;
        const hues = ["oklch(0.9 0.11 95)", "oklch(0.85 0.1 320)", "oklch(0.88 0.09 200)"];
        return (
          <circle
            key={i}
            cx={x}
            cy={y + 6}
            r="4.5"
            fill={hues[i % 3]}
            className="animate-twinkle"
            style={{ animationDelay: `${i * 0.35}s`, filter: "drop-shadow(0 0 6px currentColor)" }}
          />
        );
      })}
    </svg>
  );
}

function PineSilhouettes() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 220"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full opacity-40 sm:h-48"
    >
      {[60, 190, 330, 470, 620, 760, 900, 1040, 1160].map((x, i) => {
        const h = 110 + ((i * 37) % 70);
        return (
          <g key={x} fill="oklch(0.55 0.07 165 / 0.55)">
            <path d={`M${x} ${220 - h} L${x + 46} 220 H${x - 46} Z`} />
            <path d={`M${x} ${220 - h * 0.7} L${x + 36} 200 H${x - 36} Z`} />
          </g>
        );
      })}
    </svg>
  );
}

function WelcomePage() {
  const { data, isLoading, error } = usePartyData();

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-12 sm:py-16">
      {/* Layered pastel radial gradient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, oklch(0.92 0.06 305 / 0.85), transparent 55%), radial-gradient(ellipse at 85% 20%, oklch(0.94 0.06 65 / 0.8), transparent 55%), radial-gradient(ellipse at 50% 95%, oklch(0.96 0.08 95 / 0.75), transparent 60%)",
        }}
      />
      <StarField count={40} className="opacity-70" />
      <FloatingParticles count={22} />
      <FairyLights side="left" />
      <FairyLights side="right" />
      <PineSilhouettes />

      <div className="relative mx-auto max-w-4xl">
        <div className="glass rounded-[2rem] px-5 py-10 text-center shadow-[var(--shadow-lift)] sm:rounded-[2.5rem] sm:px-10 sm:py-14">
          {error && <p className="mb-4 text-sm text-muted-foreground">{error}</p>}

          {isLoading || !data ? (
            <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
              <Skeleton className="h-8 w-52 rounded-full" />
              <Skeleton className="h-64 w-64 rounded-full" />
              <Skeleton className="h-24 w-full rounded-3xl" />
            </div>
          ) : (
            <>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-[0.7rem] uppercase tracking-[0.3em] text-primary sm:text-sm"
                style={{ textShadow: "0 0 18px oklch(0.72 0.14 315 / 0.35)" }}
              >
                Teddy Bear Picnic & Starlight Camp
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 90 }}
                className="mt-4 font-display text-6xl font-bold tracking-tight sm:text-8xl"
                style={{
                  background:
                    "linear-gradient(100deg, oklch(0.66 0.15 315), oklch(0.85 0.12 95) 45%, oklch(0.7 0.13 300))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  filter: "drop-shadow(0 6px 24px oklch(0.72 0.14 315 / 0.35))",
                }}
              >
                {data.birthdayGirl.name}
              </motion.h1>
              <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground sm:text-lg">
                {data.birthdayGirl.tagline}
              </p>

              {/* Ornate hero frame */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ rotateX: -8, rotateY: 8, scale: 1.03 }}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                className="relative mx-auto mt-10 h-60 w-60 sm:h-80 sm:w-80"
              >
                <span
                  aria-hidden
                  className="absolute -inset-6 animate-pulse rounded-full blur-2xl"
                  style={{ background: "oklch(0.8 0.1 305 / 0.5)" }}
                />
                <div
                  className="relative h-full w-full rounded-full p-[6px] shadow-[0_0_70px_oklch(0.9_0.1_95_/_0.55)]"
                  style={{ background: "var(--gradient-glow)" }}
                >
                  <div
                    className="h-full w-full rounded-full p-[5px]"
                    style={{
                      background:
                        "conic-gradient(from 0deg, oklch(0.92 0.12 92), oklch(0.75 0.1 78), oklch(0.96 0.09 95), oklch(0.78 0.11 84), oklch(0.92 0.12 92))",
                    }}
                  >
                    <img
                      src={data.birthdayGirl.heroImage}
                      alt={`${data.birthdayGirl.name} with her teddy bear at the camp picnic`}
                      width={1024}
                      height={1024}
                      className="h-full w-full rounded-full border-4 border-white/80 object-cover"
                    />
                  </div>
                </div>

                {/* orbiting sparkles */}
                {[0, 1, 2, 3].map((i) => (
                  <motion.svg
                    key={i}
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="absolute left-1/2 top-1/2 h-4 w-4 sm:h-5 sm:w-5"
                    style={{ originX: "50%", originY: "50%" }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14 + i * 3, repeat: Infinity, ease: "linear" }}
                    initial={{ rotate: i * 90 }}
                  >
                    <g transform={`translate(0 ${-88 - i * 6})`}>
                      <path
                        d="M12 2l2.3 6.1L20.5 10l-5.4 3.4L16.6 20 12 16.4 7.4 20l1.5-6.6L3.5 10l6.2-1.9z"
                        fill="oklch(0.93 0.12 95)"
                      />
                    </g>
                  </motion.svg>
                ))}
              </motion.div>

              <div className="mt-14 grid gap-5 sm:grid-cols-3">
                {[
                  { icon: CalendarHeart, label: "Date", value: data.eventDetails.date },
                  { icon: Clock, label: "Time", value: data.eventDetails.time },
                  { icon: MapPin, label: "Venue", value: data.eventDetails.venue },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="glass relative rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-20px_oklch(0.85_0.12_95_/_0.8)]"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-[3px] rounded-[1.4rem] border border-white/50"
                    />
                    <span
                      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 40% 30%, oklch(0.96 0.07 95), oklch(0.9 0.06 305))",
                        boxShadow: "0 0 24px oklch(0.9 0.1 95 / 0.6)",
                      }}
                    >
                      <item.icon className="h-6 w-6 text-primary" />
                    </span>
                    <p className="mt-4 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">{item.value}</p>
                  </motion.div>
                ))}
              </div>

              <Link
                to="/countdown"
                className="mt-12 inline-flex rounded-full bg-primary px-8 py-3.5 font-display font-semibold text-primary-foreground shadow-[0_0_45px_oklch(0.72_0.14_315_/_0.55)] transition-transform hover:scale-105"
              >
                Enter the Starlight Countdown
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
