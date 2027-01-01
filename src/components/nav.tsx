import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { NAV } from "@/lib/site";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Menu, Command } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Nav({ onOpenCommand }: { onOpenCommand: () => void }) {
  const home = useLocation({ select: (location) => location.pathname === "/" });
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  return (
    <header className={`mast ${scrolled ? "compact" : ""}`}>
      <Link to="/" aria-label="Milan Soni — Home" className="brand">
        <svg width="58" height="32" viewBox="0 0 66 34" fill="currentColor" aria-hidden="true">
          <path d="M0 31 8 3h8l3 15L31 3h9l-8 28h-8l4.6-15.9L16 31h-2L11 15 6.6 31Z" />
          <path d="M65 3H47c-7 0-10 10-6 14l8 7H37l-2 7h18c7 0 10-10 6-14l-8-7h12Z" />
        </svg>
      </Link>
      {home && !scrolled && (
        <span className="signal micro availability">Available immediately</span>
      )}
      <nav className="primary-nav" aria-label="Main">
        {NAV.slice(1, -1).map((n) => (
          <Link
            key={n.label}
            to={n.to}
            hash={n.hash}
            activeOptions={{ exact: true, includeHash: true }}
            className="line-link"
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="utilities">
        <ThemeToggle />
        <button
          className="command-key"
          onClick={onOpenCommand}
          aria-label="Search and quick links"
          title="Search (Ctrl / Cmd + K)"
        >
          <Command size={15} /> K
        </button>
        <Link className="pill outline-pill" to="/contact">
          Let's talk <ArrowUpRight size={17} />
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <button aria-label="Toggle menu" className="mobile-menu">
              <Menu />
            </button>
          </SheetTrigger>
          <SheetContent className="bg-background pt-14 px-6 overflow-y-auto">
            <div className="mobile-theme">
              <ThemeToggle />
            </div>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Site pages and quick links</SheetDescription>
            {NAV.map((n) => (
              <SheetClose asChild key={n.label}>
                <Link
                  className="text-3xl py-2"
                  to={n.to}
                  hash={n.hash}
                  activeOptions={{ exact: true, includeHash: true }}
                >
                  {n.label}
                </Link>
              </SheetClose>
            ))}
            <SheetClose asChild>
              <button
                className="mt-6 py-4 text-left border-t border-hairline"
                onClick={onOpenCommand}
              >
                Search and quick links
              </button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
