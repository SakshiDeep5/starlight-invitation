import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";
import { StarField } from "@/components/camp/StarField";
import { TeddyBear } from "@/components/camp/TeddyBear";
import { usePartyData } from "@/services/usePartyData";

export const Route = createFileRoute("/finale")({
  head: () => ({
    meta: [
      { title: "Starlight Finale & Thank You — Aria's Camp" },
      {
        name: "description",
        content: "Shooting stars, waving teddies and a hug to send you off from Starlight Camp.",
      },
      { property: "og:title", content: "Starlight Finale & Thank You" },
      { property: "og:description", content: "Thank you for camping with us under the stars." },
    ],
  }),
  component: FinalePage,
});

function FinalePage() {
  const { data } = usePartyData();
  const [hugs, setHugs] = useState<number[]>([]);

  const sendHug = () => {
    const id = Date.now();
    setHugs((h) => [...h, id]);
    window.setTimeout(() => setHugs((h) => h.filter((x) => x !== id)), 3000);
  };

  return (
    <main className="night-scene relative min-h-screen overflow-hidden px-4 py-16">
      <StarField count={120} />

      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-px w-40 bg-gradient-to-r from-transparent via-starlight to-transparent"
          initial={{ x: "-20vw", y: `${10 + i * 18}vh`, opacity: 0 }}
          animate={{ x: "110vw", y: `${40 + i * 15}vh`, opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 2.4, ease: "easeIn" }}
        />
      ))}

      <div className="relative mx-auto max-w-2xl text-center">
        <h1 className="text-glow font-display text-4xl font-bold text-starlight sm:text-5xl">
          Thank You for Camping With Us
        </h1>
        <p className="mt-4 text-white/75">
          {data?.birthdayGirl.name ?? "Aria"} and the bears cannot wait to see you at{" "}
          {data?.eventDetails.venue ?? "the glade"} on {data?.eventDetails.date ?? "the big day"}.
        </p>

        <div className="mt-10 flex items-end justify-center gap-4">
          <TeddyBear waving className="h-28 w-28" />
          <TeddyBear className="h-36 w-36" />
          <TeddyBear waving className="h-24 w-24" />
        </div>

        <div className="relative mt-12">
          <button
            type="button"
            onClick={sendHug}
            className="inline-flex items-center gap-2 rounded-full bg-starlight px-8 py-4 font-display text-lg font-semibold text-night shadow-[var(--shadow-glow)] transition-transform hover:scale-105 active:scale-95"
          >
            <Heart className="h-5 w-5 fill-night" /> Send a Hug
          </button>

          <AnimatePresence>
            {hugs.map((id) => (
              <motion.span
                key={id}
                initial={{ opacity: 1, y: 0, scale: 0.6 }}
                animate={{ opacity: 0, y: -160, scale: 1.4, x: Math.random() * 160 - 80 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.6, ease: "easeOut" }}
                className="pointer-events-none absolute left-1/2 top-0"
              >
                <Heart className="h-8 w-8 fill-peach text-peach" />
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <Link
          to="/welcome"
          className="mt-12 inline-block text-sm font-semibold text-starlight/80 underline underline-offset-4"
        >
          Read the invitation again
        </Link>
      </div>
    </main>
  );
}
