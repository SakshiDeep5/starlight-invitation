import { createFileRoute } from "@tanstack/react-router";
import { HostsSection } from "@/components/sections/HostsSection";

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
  component: Page,
});

function Page() {
  return (
    <main>
      <HostsSection />
    </main>
  );
}
