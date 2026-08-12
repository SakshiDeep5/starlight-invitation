import { createFileRoute } from "@tanstack/react-router";
import { RsvpSection } from "@/components/sections/RsvpSection";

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
  component: Page,
});

function Page() {
  return (
    <main>
      <RsvpSection />
    </main>
  );
}
