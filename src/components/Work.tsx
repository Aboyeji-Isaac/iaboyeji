import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { projects } from "../data";
import { ConclaveMark } from "./ConclaveMark";

export default function Work() {
  const rail = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);

  const measure = useCallback(() => {
    const r = rail.current;
    if (r) setOverflowing(r.scrollWidth > r.clientWidth + 2);
  }, []);

  useEffect(() => {
    measure();
    const r = rail.current;
    if (!r || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(r);
    return () => ro.disconnect();
  }, [measure]);

  const by = (dir: 1 | -1) => {
    const r = rail.current;
    if (r) r.scrollBy({ left: dir * r.clientWidth * 0.8, behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { by(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { by(-1); e.preventDefault(); }
  };

  return (
    <section className="blk" id="work" aria-labelledby="wk">
      <div className="wrap">
        <div className="lab mono"><b>Selected work</b><span>{projects.length} projects</span></div>
        <div className="wh">
          <h2 id="wk">Things I've shipped</h2>
          <div className="arrows" hidden={!overflowing}>
            <button type="button" aria-label="Previous projects" onClick={() => by(-1)}>←</button>
            <button type="button" aria-label="Next projects" onClick={() => by(1)}>→</button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={0} aria-label="Projects, scroll sideways" onKeyDown={onKey}>
          {projects.map((p) => (
            <a className="pc" href={p.href} key={p.title}>
              <div className={`img ${p.gradient}`}>
                <span className="v mono">View site ↗</span>
                {p.conclave ? <ConclaveMark big label="Conclave loading mark" /> : <i>{p.initials}</i>}
              </div>
              <div className="m mono"><span>{p.left}</span><span>{p.right}</span></div>
              <h3>
                {p.title}
                {p.conclave && <ConclaveMark size={22} />}
              </h3>
              <p>{p.blurb}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
