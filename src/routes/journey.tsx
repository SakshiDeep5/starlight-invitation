import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { usePartyData } from "@/services/usePartyData";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "The Birthday Journey — Aria's Storybook Timeline" },
      {
        name: "description",
        content: "Three years of tiny paws: a polaroid storybook timeline of Aria's first years.",
      },
      { property: "og:title", content: "The Birthday Journey" },
      { property: "og:description", content: "Year one to year three, framed in wooden polaroids." },
    ],
  }),
  component: JourneyPage,
});

function JourneyPage() {
  const { data, isLoading } = usePartyData();

  return (
    <main className="relative min-h-screen px-4 py-14">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">The Birthday Journey</h1>
        <p className="mt-3 text-muted-foreground">
          Turn the pages of our little ranger's storybook.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading || !data
            ? Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-96 w-full rounded-3xl" />
              ))
            : data.timeline.map((m, i) => (
                <motion.article
                  key={m.id}
                  initial={{ opacity: 0, rotateY: -35, y: 40 }}
                  whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 70, damping: 14 }}
                  whileHover={{ rotateX: 6, rotateY: -6, translateY: -10 }}
                  style={{ transformStyle: "preserve-3d", perspective: 900 }}
                  className="rounded-3xl border-4 border-wood/40 bg-peach p-4 shadow-[var(--shadow-cozy)]"
                >
                  <img
                    src={m.image}
                    alt={`${m.year}: ${m.title}`}
                    loading="lazy"
                    width={768}
                    height={768}
                    className="aspect-square w-full rounded-2xl border-2 border-white object-cover"
                  />
                  <p className="mt-4 font-display text-xs uppercase tracking-[0.3em] text-primary">
                    {m.year}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold">{m.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{m.caption}</p>
                </motion.article>
              ))}
        </div>
      </div>
    </main>
  );
}
