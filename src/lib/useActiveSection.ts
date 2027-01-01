"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/site";

export function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      const line = window.innerHeight * 0.4;
      const passed = sections.filter(({ id }) => {
        const el = document.getElementById(id);
        return el !== null && el.getBoundingClientRect().top <= line;
      });

      // The last section can be too short to ever reach the line.
      const root = document.documentElement;
      const atBottom =
        window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;

      const current = atBottom ? sections.at(-1) : passed.at(-1);
      setActive(current?.id ?? null);
    }

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}
