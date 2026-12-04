import { useEffect, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Live clock for a time zone, rendered as "10:38 WAT". */
export function useClock(timeZone: string, suffix: string) {
  const [text, setText] = useState(suffix);
  useEffect(() => {
    const tick = () => {
      try {
        const t = new Date().toLocaleTimeString("en-GB", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
        });
        setText(`${t} ${suffix}`);
      } catch {
        setText(suffix);
      }
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone, suffix]);
  return text;
}
