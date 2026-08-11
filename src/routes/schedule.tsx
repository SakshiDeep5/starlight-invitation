import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CakeSlice, Flame, Music4, CupSoda } from "lucide-react";
import { usePartyData } from "@/services/usePartyData";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Camp Schedule & Activities — Starlight Camp" },
      {
        name: "description",
        content:
          "Fairy tea, a giant bubble show, cake cutting and campfire songs — tap a picnic basket for details.",
      },
      { property: "og:title", content: "Camp Schedule & Activities" },
      { property: "og:description", content: "The full run of the Teddy Bear Picnic afternoon." },
    ],
  }),
  component: SchedulePage,
});

const icons = { tea: CupSoda, bubbles: Music4, cake: CakeSlice, campfire: Flame };

function SchedulePage() {
  const { data, isLoading } = usePartyData();
  const [open, setOpen] = useState<string | null>(null);

  const burst = async (e: React.MouseEvent) => {
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 45,
      spread: 55,
      scalar: 0.8,
      colors: ["#F3E8FF", "#FEF9C3", "#FFEDD5", "#DCFCE7", "#E0F2FE"],
      origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
    });
  };

  return (
    <main className="relative min-h-screen px-4 py-14">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Camp Schedule</h1>
        <p className="mt-3 text-muted-foreground">
          Tap a picnic basket to peek at what's inside.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {isLoading || !data
            ? Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-44 w-full rounded-3xl" />
              ))
            : data.schedule.map((a, i) => {
                const Icon = icons[a.icon];
                const isOpen = open === a.id;
                return (
                  <motion.button
                    key={a.id}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={(e) => {
                      setOpen(isOpen ? null : a.id);
                      if (!isOpen) void burst(e);
                    }}
                    className="glass rounded-3xl border-2 border-wood/30 p-6 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mint">
                        <Icon className="h-7 w-7 text-primary" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                          {a.time}
                        </p>
                        <h2 className="truncate font-display text-xl font-semibold">{a.title}</h2>
                      </div>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden text-sm text-muted-foreground"
                        >
                          <span className="mt-4 block">{a.description}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
        </div>
      </div>
    </main>
  );
}
