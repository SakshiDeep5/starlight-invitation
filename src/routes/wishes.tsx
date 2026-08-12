import { createFileRoute } from "@tanstack/react-router";
import { WishesSection } from "@/components/sections/WishesSection";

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
  component: Page,
});

function Page() {
  return (
    <main>
      <WishesSection />
    </main>
  );
}
