import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { CalendarHeart, Clock, MapPin } from "lucide-react";
import { FloatingParticles } from "@/components/camp/StarField";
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

function WelcomePage() {
  const { data, isLoading, error } = usePartyData();

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-14">
      <FloatingParticles count={22} />
      <div className="relative mx-auto max-w-4xl text-center">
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
              className="font-display text-sm uppercase tracking-[0.3em] text-primary"
            >
              Teddy Bear Picnic & Starlight Camp
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 90 }}
              className="mt-3 font-display text-5xl font-bold text-foreground sm:text-7xl"
            >
              {data.birthdayGirl.name}
            </motion.h1>
            <p className="mt-2 text-lg text-muted-foreground">
              {data.birthdayGirl.tagline} — turning {data.birthdayGirl.age}!
            </p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mx-auto mt-10 h-64 w-64 rounded-full p-2 shadow-[0_0_60px_oklch(0.9_0.1_95_/_0.55)] sm:h-80 sm:w-80"
              style={{ background: "var(--gradient-glow)" }}
            >
              <img
                src={data.birthdayGirl.heroImage}
                alt={`${data.birthdayGirl.name} with her teddy bear at the camp picnic`}
                width={1024}
                height={1024}
                className="h-full w-full rounded-full border-4 border-white/70 object-cover"
              />
            </motion.div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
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
                  className="glass rounded-3xl p-6"
                >
                  <item.icon className="mx-auto h-7 w-7 text-primary" />
                  <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <Link
              to="/countdown"
              className="mt-10 inline-flex rounded-full bg-primary px-7 py-3 font-display font-semibold text-primary-foreground shadow-[var(--shadow-cozy)] transition-transform hover:scale-105"
            >
              Enter the Starlight Countdown
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
