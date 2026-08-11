import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { usePartyData } from "@/services/usePartyData";
import { Skeleton } from "@/components/ui/skeleton";
import type { Photo } from "@/data/partyData";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Starlight Photo Gallery — Aria's Camp Memories" },
      {
        name: "description",
        content: "Polaroids strung on fairy lights: swing them, tap them, and view them up close.",
      },
      { property: "og:title", content: "Starlight Photo Gallery" },
      { property: "og:description", content: "Camp memories hanging from the pines." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data, isLoading } = usePartyData();
  const [active, setActive] = useState<Photo | null>(null);
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  const swing = (id: string) => {
    const el = refs.current[id];
    if (!el) return;
    gsap.fromTo(
      el,
      { rotate: -6 },
      { rotate: 6, duration: 0.4, yoyo: true, repeat: 3, ease: "sine.inOut", clearProps: "rotate" },
    );
  };

  return (
    <main className="night-scene relative min-h-screen px-4 py-14">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="text-glow font-display text-4xl font-bold text-starlight sm:text-5xl">
          Starlight Photo Gallery
        </h1>
        <p className="mt-3 text-white/70">Hover or tap a polaroid to make it swing.</p>

        <div className="relative mt-14">
          <div className="absolute inset-x-0 top-0 h-8">
            <svg viewBox="0 0 800 40" preserveAspectRatio="none" className="h-8 w-full">
              <path
                d="M0 6 Q200 40 400 12 T800 8"
                stroke="oklch(0.85 0.06 95 / 0.6)"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          <div className="grid gap-8 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading || !data
              ? Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-72 w-full rounded-2xl" />
                ))
              : data.gallery.map((p) => (
                  <div
                    key={p.id}
                    ref={(el) => {
                      refs.current[p.id] = el;
                    }}
                    onMouseEnter={() => swing(p.id)}
                    style={{ transformOrigin: "top center" }}
                  >
                    <span className="mx-auto block h-6 w-px bg-starlight/60" />
                    <button
                      type="button"
                      onClick={() => {
                        swing(p.id);
                        setActive(p);
                      }}
                      className="w-full rounded-2xl bg-white/90 p-3 pb-8 shadow-[var(--shadow-lift)] transition-transform hover:scale-[1.02]"
                    >
                      <img
                        src={p.src}
                        alt={p.caption}
                        loading="lazy"
                        width={768}
                        height={768}
                        className="aspect-square w-full rounded-lg object-cover"
                      />
                      <p className="mt-3 font-display text-sm text-night">{p.caption}</p>
                    </button>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night/80 p-6 backdrop-blur-md"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
        >
          <div className="max-w-lg rounded-3xl bg-white/95 p-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={active.src}
              alt={active.caption}
              className="w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="font-display text-night">{active.caption}</p>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close photo"
                className="rounded-full bg-secondary p-2 text-secondary-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
