import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { StarField } from "@/components/camp/StarField";
import { TeddyBear } from "@/components/camp/TeddyBear";
import { usePartyData } from "@/services/usePartyData";

export const Route = createFileRoute("/countdown")({
  head: () => ({
    meta: [
      { title: "Starlight Countdown Camp — Aria's Birthday" },
      {
        name: "description",
        content: "Live countdown in glowing paper lanterns until Aria's Starlight Camp birthday.",
      },
      { property: "og:title", content: "Starlight Countdown Camp" },
      { property: "og:description", content: "Counting down the days under a sky full of stars." },
    ],
  }),
  component: CountdownPage,
});

function useCountdown(iso?: string) {
  const [left, setLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    if (!iso) return;
    const target = new Date(iso).getTime();
    const tick = () => {
      const diff = Math.max(target - Date.now(), 0);
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [iso]);
  return left;
}

function Lantern({ value, label, delay }: { value: number; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: [0, -10, 0] }}
      transition={{
        opacity: { delay },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
      }}
      className="flex flex-col items-center"
    >
      <span className="h-6 w-px bg-white/30" />
      <div className="lantern-glow flex h-24 w-20 flex-col items-center justify-center rounded-2xl border border-white/40 bg-starlight/80 sm:h-28 sm:w-24">
        <span className="font-display text-3xl font-bold text-night sm:text-4xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-xs uppercase tracking-[0.25em] text-white/70">{label}</span>
    </motion.div>
  );
}

function CountdownPage() {
  const { data } = usePartyData();
  const t = useCountdown(data?.eventDetails.isoDate);

  return (
    <main className="night-scene relative min-h-screen overflow-hidden px-4 py-16">
      <StarField count={110} />
      <div className="relative mx-auto max-w-4xl text-center">
        <h1 className="text-glow font-display text-4xl font-bold text-starlight sm:text-5xl">
          The Starlight Countdown Camp
        </h1>
        <p className="mt-3 text-white/70">
          Lanterns are lit at {data?.eventDetails.venue ?? "the glade"}. The bears are getting
          sleepy.
        </p>

        <div className="mt-12 grid grid-cols-2 justify-items-center gap-6 sm:grid-cols-4">
          <Lantern value={t.days} label="Days" delay={0} />
          <Lantern value={t.hours} label="Hours" delay={0.2} />
          <Lantern value={t.minutes} label="Minutes" delay={0.4} />
          <Lantern value={t.seconds} label="Seconds" delay={0.6} />
        </div>

        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative mx-auto mt-16 w-72 sm:w-96"
        >
          <svg viewBox="0 0 300 170" className="w-full">
            <defs>
              <mask id="crescent">
                <rect width="300" height="170" fill="black" />
                <circle cx="150" cy="80" r="72" fill="white" />
                <circle cx="150" cy="30" r="72" fill="black" />
              </mask>
            </defs>
            <rect
              width="300"
              height="170"
              fill="oklch(0.93 0.11 95)"
              mask="url(#crescent)"
              opacity="0.95"
            />
          </svg>
          <TeddyBear
            sleeping
            className="absolute left-1/2 top-[26%] h-24 w-24 -translate-x-1/2 sm:h-28 sm:w-28"
          />
          <span className="absolute right-14 top-8 font-display text-2xl text-white/70">z z z</span>
        </motion.div>
      </div>
    </main>
  );
}
