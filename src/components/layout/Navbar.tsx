import { useEffect, useState } from "react";
import { FileText, Menu } from "lucide-react";
import { useLocation } from "wouter";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCommandPalette } from "@/components/ui/CommandPalette";

const NAV_LINKS = [
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const lenis = useLenis();
  const {
    setOpen: setCommandOpen,
    preload: preloadCommandPalette,
  } = useCommandPalette();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [mobileOpen, lenis]);

  useEffect(() => {
    if (location !== "/") {
      setActiveId("");
      return;
    }

    const updateActiveFromHash = () => {
      const hash = window.location.hash.slice(1);
      const match = NAV_LINKS.find((link) => link.id === hash);
      setActiveId(match?.id ?? "");
    };
    updateActiveFromHash();
    window.addEventListener("hashchange", updateActiveFromHash);

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener("hashchange", updateActiveFromHash);
      observer.disconnect();
    };
  }, [location]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const scrollToSection = () => {
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: -84 });
      } else {
        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
    };

    if (location !== "/") {
      setLocation("/");
      window.setTimeout(scrollToSection, 100);
      return;
    }
    scrollToSection();
  };

  return (
    <header
      className={cn(
        "site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/70 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto px-4 sm:px-6 max-w-6xl flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#home");
          }}
          className="text-lg font-bold text-foreground flex items-center gap-2.5 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 text-primary flex items-center justify-center text-sm font-mono">
            P
          </span>
          <span>Pratheeksha</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "text-sm font-medium transition-colors py-1 relative",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              onMouseEnter={preloadCommandPalette}
              onFocus={preloadCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-border bg-card/60 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <span>Search</span>
              <kbd className="text-[11px] text-foreground/80">Ctrl+K</kbd>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 h-9 text-sm font-medium rounded-full px-4 border border-border bg-card/60 text-foreground hover:border-primary/60 hover:text-primary transition-colors"
            >
              <FileText size={14} />
              Resume
            </a>
          </div>
        </nav>

        {/* Mobile Sheet Menu */}
        <div className="lg:hidden flex items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-card/80 transition-colors"
              >
                <Menu size={22} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              data-lenis-prevent
              className="bg-background border-border w-[280px] sm:w-[320px] flex flex-col justify-between"
            >
              <div>
                <SheetHeader className="text-left mb-6">
                  <SheetTitle className="text-foreground">Navigation</SheetTitle>
                  <SheetDescription className="text-muted-foreground">
                    Jump to a section or open resume.
                  </SheetDescription>
                </SheetHeader>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeId === link.id;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(link.href);
                        }}
                        className={cn(
                          "px-3 py-3 rounded-lg text-base font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-secondary/60"
                        )}
                      >
                        {link.name}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-border space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-between"
                  onClick={() => {
                    setMobileOpen(false);
                    setCommandOpen(true);
                  }}
                >
                  <span>Command palette</span>
                  <kbd className="text-xs font-mono text-muted-foreground">Ctrl+K</kbd>
                </Button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => setMobileOpen(false)}
                  className="block"
                >
                  <Button className="w-full gap-2">
                    <FileText size={16} />
                    Resume
                  </Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
