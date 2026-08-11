import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send } from "lucide-react";
import { StarField } from "@/components/camp/StarField";
import { usePartyData } from "@/services/usePartyData";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/wishes")({
  head: () => ({
    meta: [
      { title: "Wishing Wall & Sky Lanterns — Aria's Camp" },
      {
        name: "description",
        content: "Send a birthday wish to Aria and watch it float away as a glowing sky lantern.",
      },
      { property: "og:title", content: "Wishing Wall & Sky Lanterns" },
      { property: "og:description", content: "Every wish becomes a lantern in the night sky." },
    ],
  }),
  component: WishesPage,
});

const lanternTints = ["bg-peach", "bg-mint", "bg-sky", "bg-lavender", "bg-starlight"];

function WishesPage() {
  const { wishes, isLoading, addWish } = usePartyData();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [floating, setFloating] = useState<{ id: number; text: string }[]>([]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const id = Date.now();
    setFloating((f) => [...f, { id, text: message.trim().slice(0, 40) }]);
    window.setTimeout(() => setFloating((f) => f.filter((x) => x.id !== id)), 9000);
    await addWish(name, message);
    setMessage("");
  };

  return (
    <main className="night-scene relative min-h-screen overflow-hidden px-4 py-14">
      <StarField count={90} />

      <AnimatePresence>
        {floating.map((f) => (
          <motion.div
            key={f.id}
            initial={{ y: "80vh", opacity: 0, x: 0 }}
            animate={{ y: "-20vh", opacity: [0, 1, 1, 0], x: [0, 30, -20, 10] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 9, ease: "easeOut" }}
            className="pointer-events-none absolute left-1/2 z-[60] w-40 -translate-x-1/2"
          >
            <div className="lantern-glow rounded-2xl bg-starlight/90 px-3 py-4 text-center text-xs font-semibold text-night">
              {f.text}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="relative mx-auto max-w-3xl">
        <h1 className="text-glow text-center font-display text-4xl font-bold text-starlight sm:text-5xl">
          Wishing Wall
        </h1>
        <p className="mt-3 text-center text-white/70">
          Write a blessing and release it into the starlight.
        </p>

        <form onSubmit={onSubmit} className="glass-night mt-10 rounded-3xl p-5">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-ring"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={3}
            placeholder="A wish for Aria…"
            className="mt-3 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-starlight px-6 py-3 font-display font-semibold text-night transition-transform hover:scale-[1.02]"
          >
            <Send className="h-4 w-4" /> Release my lantern
          </button>
        </form>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-28 w-full rounded-3xl bg-white/10" />
              ))
            : wishes.map((w, i) => (
                <motion.blockquote
                  key={w.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-3xl p-5 text-night ${lanternTints[i % lanternTints.length]}`}
                >
                  <p className="text-sm">"{w.message}"</p>
                  <footer className="mt-3 font-display text-sm font-semibold">— {w.name}</footer>
                </motion.blockquote>
              ))}
        </div>
      </div>
    </main>
  );
}
