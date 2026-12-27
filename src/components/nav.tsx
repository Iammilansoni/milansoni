import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { MSLogo } from "@/components/ui/ms-logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Nav({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { location } = useRouterState();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 8);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-150%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`glass rounded-full flex items-center justify-between gap-2 px-3 py-2 transition-all ${
            scrolled ? "shadow-elevated bg-background/60" : ""
          }`}
        >
          <Link
            to="/"
            className="flex items-center gap-2.5 pl-1 pr-3"
            aria-label="Milan Soni — Home"
          >
            <MSLogo size={30} />
            <span className="font-display text-lg leading-none hidden sm:block">{SITE.name}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            {NAV.slice(1).map((item) => {
              const active =
                location.pathname === item.to ||
                (item.to !== "/" && location.pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`block px-3 py-1.5 rounded-full transition-colors ${
                    active
                      ? "text-foreground bg-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 text-xs text-muted-foreground border border-hairline rounded-full px-3 py-1.5 hover:text-foreground hover:bg-secondary transition"
            >
              <span>Search</span>
              <kbd className="font-mono text-[10px] bg-secondary border border-hairline rounded px-1 py-0.5">
                ⌘K
              </kbd>
            </button>
            <Link
              to="/contact"
              className="hidden md:block text-sm rounded-full bg-foreground text-background px-4 py-1.5 hover:opacity-90 transition"
            >
              Hire me
            </Link>

            {/* Mobile Nav */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="md:hidden h-9 w-9 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors ml-1"
                  aria-label="Toggle Menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="border-l border-hairline bg-background/95 backdrop-blur-2xl sm:max-w-xs flex flex-col justify-between"
              >
                <div>
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Access links to different pages
                  </SheetDescription>
                  <nav className="mt-12 flex flex-col gap-2">
                    {NAV.map((item) => {
                      const active =
                        location.pathname === item.to ||
                        (item.to !== "/" && location.pathname.startsWith(item.to));
                      return (
                        <SheetClose asChild key={item.to}>
                          <Link
                            to={item.to}
                            className={`text-xl font-display px-4 py-3 rounded-2xl transition-all ${
                              active
                                ? "bg-secondary text-foreground"
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </SheetClose>
                      );
                    })}
                    <SheetClose asChild>
                      <button
                        type="button"
                        onClick={onOpenCommand}
                        className="mt-2 flex items-center gap-3 text-base font-sans px-4 py-3 rounded-2xl border border-hairline bg-secondary/40 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                      >
                        <Search className="h-4 w-4" />
                        <span>Search &amp; quick links</span>
                      </button>
                    </SheetClose>
                  </nav>
                </div>
                <div className="pb-8">
                  <SheetClose asChild>
                    <Link
                      to="/contact"
                      className="block w-full text-center text-sm rounded-full bg-foreground text-background px-6 py-4 hover:opacity-90 transition font-medium"
                    >
                      Hire me
                    </Link>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
