import { profile } from "../data";

export default function Wrapped() {
  return (
    <div className="wrap">
      <a className="yr" href={profile.wrapped} aria-label="Open GitHub Wrapped 2026">
        <div>
          <span className="mono" style={{ color: "var(--dim)" }}>GitHub Wrapped</span>
          <h2>My year<br />in <em>code</em></h2>
          <p>Commits, streaks and top languages for 2026, straight from git-wrapped.</p>
        </div>
        <span className="go mono">Open wrapped <b>↗</b></span>
      </a>
    </div>
  );
}
