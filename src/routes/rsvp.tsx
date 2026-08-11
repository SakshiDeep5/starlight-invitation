import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Flame, Stamp } from "lucide-react";
import { usePartyData } from "@/services/usePartyData";
import { PawIcon } from "@/components/camp/TeddyBear";

export const Route = createFileRoute("/rsvp")({
  head: () => ({
    meta: [
      { title: "Camp RSVP Ranger Pass — Aria's Starlight Camp" },
      {
        name: "description",
        content: "Claim your Ranger Pass: confirm attendance, guest count and a campfire song.",
      },
      { property: "og:title", content: "Camp RSVP Ranger Pass" },
      { property: "og:description", content: "Every little ranger needs an official camp pass." },
    ],
  }),
  component: RsvpPage,
});

function RsvpPage() {
  const { submitRSVP } = usePartyData();
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [song, setSong] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStatus("sending");
    await submitRSVP({ name, attending, guests, songRequest: song });
    setStatus("done");
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#F3E8FF", "#FEF9C3", "#FFEDD5", "#DCFCE7", "#E0F2FE"],
    });
  };

  return (
    <main className="relative min-h-screen px-4 py-14">
      <div className="mx-auto max-w-xl">
        <h1 className="text-center font-display text-4xl font-bold sm:text-5xl">
          Camp RSVP Ranger Pass
        </h1>
        <p className="mt-3 text-center text-muted-foreground">
          Fill in your pass and toss it on the campfire to send it.
        </p>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          className="glass relative mt-10 overflow-hidden rounded-3xl border-2 border-dashed border-wood/50 p-6"
        >
          <div className="mb-6 flex items-center gap-3 border-b border-dashed border-wood/40 pb-4">
            <PawIcon className="h-8 w-8 text-primary" />
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold">Official Ranger Ticket</p>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Starlight Camp · No. 0{guests}
              </p>
            </div>
          </div>

          <label className="block text-sm font-semibold">Ranger name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Your name"
            className="mt-2 w-full rounded-2xl border border-input bg-background/70 px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          />

          <p className="mt-5 text-sm font-semibold">Will you join the picnic?</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(["yes", "no"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAttending(v)}
                className={`rounded-2xl px-4 py-3 font-display font-semibold transition-colors ${
                  attending === v
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {v === "yes" ? "Yes, pitching my tent!" : "Sadly cannot"}
              </button>
            ))}
          </div>

          <label className="mt-5 block text-sm font-semibold">Little rangers joining</label>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="h-10 w-10 rounded-full bg-secondary font-bold"
              aria-label="Fewer guests"
            >
              −
            </button>
            <span className="w-10 text-center font-display text-2xl">{guests}</span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(12, g + 1))}
              className="h-10 w-10 rounded-full bg-secondary font-bold"
              aria-label="More guests"
            >
              +
            </button>
          </div>

          <label className="mt-5 block text-sm font-semibold">Campfire song request</label>
          <input
            value={song}
            onChange={(e) => setSong(e.target.value)}
            placeholder="Twinkle Twinkle, please!"
            className="mt-2 w-full rounded-2xl border border-input bg-background/70 px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          />

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-display font-semibold text-primary-foreground shadow-[var(--shadow-cozy)] transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            <Flame className="h-5 w-5" />
            {status === "sending" ? "Sending to the campfire…" : "Send my Ranger Pass"}
          </button>

          {status === "done" && (
            <motion.div
              initial={{ scale: 2, opacity: 0, rotate: -25 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              transition={{ type: "spring", stiffness: 160, damping: 12 }}
              className="pointer-events-none absolute inset-x-0 bottom-24 mx-auto flex w-56 flex-col items-center rounded-2xl border-4 border-primary/70 bg-background/70 p-3 text-primary"
            >
              <Stamp className="h-7 w-7" />
              <p className="font-display text-lg font-bold uppercase tracking-widest">
                Ranger Approved
              </p>
            </motion.div>
          )}
        </motion.form>
      </div>
    </main>
  );
}
