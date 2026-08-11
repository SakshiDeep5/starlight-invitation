import { Link, useRouterState } from "@tanstack/react-router";
import { PawIcon } from "@/components/camp/TeddyBear";

const links = [
  { to: "/welcome", label: "Welcome" },
  { to: "/countdown", label: "Countdown" },
  { to: "/journey", label: "Journey" },
  { to: "/schedule", label: "Schedule" },
  { to: "/gallery", label: "Gallery" },
  { to: "/rsvp", label: "RSVP" },
  { to: "/wishes", label: "Wishes" },
  { to: "/hosts", label: "Hosts" },
  { to: "/finale", label: "Finale" },
] as const;

export function CampNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/") return null;

  return (
    <nav className="sticky top-0 z-[70] w-full px-3 pt-3">
      <div className="glass mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto rounded-full px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-sm font-semibold text-primary"
        >
          <PawIcon className="h-4 w-4" /> Camp
        </Link>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeProps={{ className: "bg-primary text-primary-foreground shadow-sm" }}
            inactiveProps={{ className: "text-muted-foreground hover:bg-secondary" }}
            className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
