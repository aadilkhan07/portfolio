"use client";

import { Button } from "@/components/ui/button";
import MoonIcon from "@/components/ui/moon-icon";
import SunIcon from "@/components/ui/sun-icon";
import { useTheme } from "next-themes";
import { useRef } from "react";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isTransitioningRef = useRef(false);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioningRef.current) return;
    
    const button = buttonRef.current;
    if (!button) return;

    // FIX: Remove focus immediately so the "ghost" hover/focus ring 
    // doesn't get stuck during the theme transition.
    button.blur();

    const x = e.clientX;
    const y = e.clientY;

    const rect = button.getBoundingClientRect();
    const centerX = x || rect.left + rect.width / 2;
    const centerY = y || rect.top + rect.height / 2;

    const endRadius = Math.max(
      Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2)),
      Math.sqrt(Math.pow(centerX, 2) + Math.pow(window.innerHeight - centerY, 2)),
      Math.sqrt(Math.pow(window.innerWidth - centerX, 2) + Math.pow(centerY, 2)),
      Math.sqrt(Math.pow(window.innerWidth - centerX, 2) + Math.pow(window.innerHeight - centerY, 2))
    );

    const doc = document as any;
    if (typeof doc.startViewTransition === 'function') {
      isTransitioningRef.current = true;
      
      const transition = doc.startViewTransition(async () => {
        setTheme(theme === "dark" ? "light" : "dark");
      });

      transition.ready.then(() => {
        document.documentElement.style.setProperty('--reveal-x', `${centerX}px`);
        document.documentElement.style.setProperty('--reveal-y', `${centerY}px`);
        document.documentElement.style.setProperty('--reveal-radius', `${endRadius}px`);
      });

      transition.finished.finally(() => {
        isTransitioningRef.current = false;
      });
    } else {
      // Fallback logic
      isTransitioningRef.current = true;
      const html = document.documentElement;
      html.style.clipPath = `circle(0px at ${centerX}px ${centerY}px)`;
      void html.offsetHeight;
      
      setTheme(theme === "dark" ? "light" : "dark");
      
      requestAnimationFrame(() => {
        html.style.transition = 'clip-path 700ms cubic-bezier(0.4, 0, 0.2, 1)';
        html.style.clipPath = `circle(${endRadius}px at ${centerX}px ${centerY}px)`;
        
        setTimeout(() => {
          html.style.clipPath = '';
          html.style.transition = '';
          isTransitioningRef.current = false;
        }, 700);
      });
    }
  };

  return (
    <Button
      ref={buttonRef}
      variant="ghost"
      type="button"
      size="icon"
      // Added group for better icon control and fixed width/height
      className="relative h-7 w-7 overflow-hidden"
      onClick={handleToggle}
      aria-label="Toggle theme"
    >
      <SunIcon 
        size={20} 
        className="rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-neutral-800" 
      />
      <MoonIcon 
        size={20} 
        className="absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-neutral-200" 
      />
      {/* This span helps visually clear any remaining focus artifacts 
        by ensuring the button content is self-contained.
      */}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}