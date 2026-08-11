import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import { usePartyData } from "@/services/usePartyData";
import { TeddyBear } from "@/components/camp/TeddyBear";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/hosts")({
  head: () => ({
    meta: [
      { title: "Meet the Camp Hosts & Map — Starlight Glade" },
      {
        name: "description",
        content: "Say hello to Papa Bear and Mama Bear, and find your way to Starlight Glade.",
      },
      { property: "og:title", content: "Meet the Camp Hosts & Map" },
      { property: "og:description", content: "Treasure-map directions to the picnic glade." },
    ],
  }),
  component: HostsPage,
});

function MagneticButton({ href }: { href: string }) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setOffset({
          x: (e.clientX - (r.left + r.width / 2)) * 0.3,
          y: (e.clientY - (r.top + r.height / 2)) * 0.3,
        });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-display font-semibold text-primary-foreground shadow-[var(--shadow-cozy)] transition-transform duration-200"
    >
      <Navigation className="h-4 w-4" /> Get Directions
    </a>
  );
}

function HostsPage() {
  const { data, isLoading } = usePartyData();
  const coords = data?.eventDetails.mapCoordinates;
  const mapHref = coords
    ? `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`
    : "https://www.google.com/maps";

  return (
    <main className="relative min-h-screen px-4 py-14">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Meet the Camp Hosts</h1>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {isLoading || !data
            ? Array.from({ length: 2 }).map((_, i) => (
                <Skeleton key={i} className="h-56 w-full rounded-3xl" />
              ))
            : data.hosts.map((h, i) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ rotateX: 8, rotateY: -8, translateY: -8 }}
                  style={{ transformStyle: "preserve-3d", perspective: 900 }}
                  className="glass rounded-3xl p-7"
                >
                  <TeddyBear className="mx-auto h-20 w-20" waving={i === 1} />
                  <h2 className="mt-3 font-display text-2xl font-semibold">{h.name}</h2>
                  <p className="text-xs uppercase tracking-[0.25em] text-primary">{h.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{h.message}</p>
                </motion.div>
              ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border-4 border-wood/40 bg-peach p-6 shadow-[var(--shadow-cozy)]">
          <h2 className="font-display text-2xl font-semibold">Find the Glade</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {data?.eventDetails.venue ?? "Starlight Glade"}
          </p>

          <div className="relative mt-6 h-56 rounded-2xl bg-mint/70">
            <svg viewBox="0 0 400 200" className="h-full w-full">
              <path
                d="M20 170 C110 120 90 60 190 70 S330 40 380 90"
                stroke="oklch(0.62 0.075 60)"
                strokeWidth="4"
                strokeDasharray="10 10"
                fill="none"
              />
              <circle cx="20" cy="170" r="7" fill="oklch(0.66 0.15 315)" />
            </svg>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-6 top-6 flex flex-col items-center"
            >
              <MapPin className="h-8 w-8 text-primary" />
              <TeddyBear className="h-16 w-16" />
            </motion.div>
          </div>

          <div className="mt-6">
            <MagneticButton href={mapHref} />
          </div>
        </div>
      </div>
    </main>
  );
}
