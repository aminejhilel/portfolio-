"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";

export type Theme = "dark" | "light";

interface ThemeOrigin {
  x: number;
  y: number;
}

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: (origin?: ThemeOrigin | React.MouseEvent<HTMLElement>) => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
});

const STORAGE_KEY = "portfolio-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const initial: Theme =
      saved === "light" || saved === "dark" ? saved : "dark";
    setThemeState(initial);
    document.documentElement.setAttribute("data-theme", initial);
    document.documentElement.style.colorScheme = initial;
  }, []);

  const applyTheme = (next: Theme) => {
    setThemeState(next);
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
  };

  const setTheme = (next: Theme) => {
    applyTheme(next);
  };

  const toggleTheme = (origin?: ThemeOrigin | React.MouseEvent<HTMLElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
      };
    };

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!doc.startViewTransition || reduceMotion) {
      applyTheme(next);
      return;
    }

    let x = window.innerWidth / 2;
    let y = 0;

    if (origin) {
      if ("currentTarget" in origin && origin.currentTarget instanceof HTMLElement) {
        const rect = origin.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if ("x" in origin && "y" in origin) {
        x = origin.x;
        y = origin.y;
      }
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Expanding luminous wave ring from the toggle origin
    const ring = document.createElement("span");
    ring.setAttribute("aria-hidden", "true");
    Object.assign(ring.style, {
      position: "fixed",
      left: `${x}px`,
      top: `${y}px`,
      width: "16px",
      height: "16px",
      marginLeft: "-8px",
      marginTop: "-8px",
      borderRadius: "9999px",
      pointerEvents: "none",
      zIndex: "10000",
      border: next === "light"
        ? "2px solid rgba(220, 38, 38, 0.75)"
        : "2px solid rgba(248, 113, 113, 0.85)",
      boxShadow: next === "light"
        ? "0 0 28px rgba(220, 38, 38, 0.45)"
        : "0 0 32px rgba(239, 68, 68, 0.55)",
    });
    document.body.appendChild(ring);
    ring.animate(
      [
        { transform: "scale(1)", opacity: 0.9 },
        { transform: `scale(${Math.ceil(endRadius / 8)})`, opacity: 0 },
      ],
      { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ).onfinish = () => ring.remove();

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyTheme(next);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 700,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
