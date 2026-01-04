"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { ModeToggle } from "@/components/mode-toggle";
import { useEffect } from "react";

const smoothScrollTo = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    const offset = 80; // Offset for navbar height
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

const BLUR_FADE_DELAY = 0.04;

export default function TopNavbar() {
  useEffect(() => {
    // Handle hash navigation on mount
    if (window.location.hash) {
      const hash = window.location.hash.substring(1);
      setTimeout(() => smoothScrollTo(hash), 100);
    }

    // Handle click events on anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a[href^='#']");
      if (anchor) {
        e.preventDefault();
        const href = anchor.getAttribute("href");
        if (href) {
          const id = href.substring(1);
          smoothScrollTo(id);
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <nav className="fixed top-0 left-[-350px] right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <BlurFade delay={BLUR_FADE_DELAY * 0.5}>
          <div className="flex items-center justify-end h-12 sm:h-14">
            <div className="flex items-center gap-4 sm:gap-6">
              <button
                onClick={() => smoothScrollTo("skills")}
                className="text-muted-foreground hover:text-foreground transition-colors font-satoshi font-medium text-sm"
              >
                skills
              </button>
              <button
                onClick={() => smoothScrollTo("projects")}
                className="text-muted-foreground hover:text-foreground transition-colors font-satoshi font-medium text-sm"
              >
                projects
              </button>
              <div className="h-4 w-px bg-border/20 mx-1"></div>
              <div className="-ml-10 mr-10">
                <ModeToggle />
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </nav>
  );
}

