import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "../data";
import { prefersReducedMotion, useClock } from "../hooks";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const clock = useClock(profile.timeZone, "WAT");

  // Intro animation. Every element ends fully visible, so the page is complete without it.
  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".portrait", { x: -80, opacity: 0, duration: 0.9 })
        .from(".name span", { y: 60, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.6")
        .from(".intro > *", { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <header className="hero" id="top" ref={root}>
      <svg className="arcs" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="1">
        <path d="M-50 560 C 250 120, 640 40, 1260 300" />
        <path d="M180 700 C 420 300, 800 180, 1260 520" />
        <path d="M520 -20 C 560 220, 760 330, 1000 720" />
      </svg>
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <a className="logo" href="#top">ISAAC</a>
          <ul className="mono">
            <li><a className="l" href="#top">Home</a></li>
            <li><a className="l" href="#about">About</a></li>
            <li><a className="l" href="#work">Work</a></li>
            <li><a className="l" href="#contact">Contact</a></li>
          </ul>
          <div className="clock mono"><span>Lagos (NG)</span><span>{clock}</span></div>
        </nav>

        <div className="pwrap">
          <div className="pfig">
            <div className="ring" aria-hidden="true" />
            <img
              className="portrait"
              src="/img/hero.webp"
              width={900}
              height={1600}
              alt="Portrait of Aboyeji Isaac in a white shirt, looking up and to the right"
            />
          </div>
        </div>

        <div className="intro">
          <a className="mono" href={profile.github}>{profile.githubLabel}</a>
          <p className="t mono">{profile.tagline}</p>
        </div>
        <h1 className="name"><span>Aboyeji</span><span>Isaac</span></h1>
      </div>
    </header>
  );
}
