import { createFileRoute } from "@tanstack/react-router";
import { FinaleSection } from "@/components/sections/FinaleSection";

export const Route = createFileRoute("/finale")({
  head: () => ({
    meta: [
      { title: "Starlight Finale & Thank You — Aria's Camp" },
      {
        name: "description",
        content: "Shooting stars, waving teddies and a hug to send you off from Starlight Camp.",
      },
      { property: "og:title", content: "Starlight Finale & Thank You" },
      { property: "og:description", content: "Thank you for camping with us under the stars." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main>
      <FinaleSection />
    </main>
  );
}
