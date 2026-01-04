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
    // Prevent multiple rapid clicks
    if (isTransitioningRef.current) return;
    
    const button = buttonRef.current;
    if (!button) return;

    // Get cursor position relative to viewport
    const x = e.clientX;
    const y = e.clientY;

    // Get button position as fallback
    const rect = button.getBoundingClientRect();
    const buttonX = rect.left + rect.width / 2;
    const buttonY = rect.top + rect.height / 2;

    // Use cursor position, fallback to button center
    const centerX = x || buttonX;
    const centerY = y || buttonY;

    // Calculate distance from click coordinates to the furthest corner of the screen
    // This gives us the endRadius needed to cover the entire viewport
    const corners = [
      { x: 0, y: 0 }, // Top-left
      { x: window.innerWidth, y: 0 }, // Top-right
      { x: 0, y: window.innerHeight }, // Bottom-left
      { x: window.innerWidth, y: window.innerHeight }, // Bottom-right
    ];

    const endRadius = Math.max(
      ...corners.map(corner => 
        Math.sqrt(
          Math.pow(centerX - corner.x, 2) + 
          Math.pow(centerY - corner.y, 2)
        )
      )
    );

    // Use View Transition API with root element
    const doc = document as any;
    if (typeof doc.startViewTransition === 'function') {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      
      // Start the view transition with theme change inside the callback
      const transition = doc.startViewTransition(() => {
        // Move theme state update inside the startViewTransition callback
        setTheme(theme === "dark" ? "light" : "dark");
      });

      // Set CSS custom properties when transition is ready
      // This ensures the clip-path animation triggers at the right time
      transition.ready.then(() => {
        // Set CSS custom properties for the clip-path animation
        document.documentElement.style.setProperty('--reveal-x', `${centerX}px`);
        document.documentElement.style.setProperty('--reveal-y', `${centerY}px`);
        document.documentElement.style.setProperty('--reveal-radius', `${endRadius}px`);
      });

      // Reset the flag when transition is complete
      transition.finished.finally(() => {
        isTransitioningRef.current = false;
      });
    } else {
      // Fallback: Use clip-path animation without View Transition API
      isTransitioningRef.current = true;
      const html = document.documentElement;

      // Set initial clip-path
      html.style.clipPath = `circle(0px at ${centerX}px ${centerY}px)`;
      
      // Force reflow to ensure initial state is rendered
      void html.offsetHeight;
      
      // Change theme
      setTheme(theme === "dark" ? "light" : "dark");
      
      // Animate clip-path after theme change
      requestAnimationFrame(() => {
        html.style.transition = 'clip-path 0.9s cubic-bezier(0.4, 0, 0.2, 1)';
        html.style.clipPath = `circle(${endRadius}px at ${centerX}px ${centerY}px)`;
        
        // Clean up after animation
        setTimeout(() => {
          html.style.clipPath = '';
          html.style.transition = '';
          isTransitioningRef.current = false;
        }, 900);
      });
    }
  };

  return (
    <Button
      ref={buttonRef}
      variant="ghost"
      type="button"
      size="icon"
      className="px-2 relative"
      onClick={handleToggle}
    >
      <SunIcon 
        size={20} 
        color="currentColor"
        className="text-neutral-800 dark:hidden transition-all" 
      />
      <MoonIcon 
        size={20} 
        color="currentColor"
        className="hidden dark:block text-neutral-200 transition-all" 
      />
    </Button>
  );
}
