import { useEffect, useRef } from "react";
import gsap from "gsap";
import { stats } from "../data";
import { prefersReducedMotion } from "../hooks";

function CountNumber({ value, plain }: { value: number; plain?: boolean }) {
  const el = useRef<HTMLElement>(null);
  useEffect(() => {
    if (plain || prefersReducedMotion() || !el.current) return;
    const node = el.current;
    const counter = { v: 0 };
    const tween = gsap.to(counter, {
      v: value,
      duration: 0.9,
      ease: "power3.out",
      onUpdate: () => {
        node.textContent = String(Math.round(counter.v));
      },
      onComplete: () => {
        node.textContent = String(value);
      },
    });
    return () => {
      tween.kill();
      node.textContent = String(value);
    };
  }, [value, plain]);
  return <b ref={el}>{value}</b>;
}

export default function Stats() {
  return (
    <div className="wrap">
      <div className="nums" role="list">
        {stats.map((s) => (
          <div role="listitem" key={s.label}>
            <CountNumber value={s.value} plain={s.plain} />
            <span className="mono">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
