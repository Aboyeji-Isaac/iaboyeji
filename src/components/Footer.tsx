import { profile } from "../data";

const nav: { label: string; href: string; on?: boolean }[] = [
  { label: "Home", href: "#top", on: true },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Repos", href: profile.repos },
  { label: "Wrapped", href: profile.wrapped },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="ft">
          <div className="box">
            <p className="q">You can go through my GitHub repos to see what I'm currently learning and building.</p>
            <div className="sub mono">
              <span>{profile.githubLabel}</span>
              <a href={profile.github} aria-label="Open GitHub profile">→</a>
            </div>
          </div>

          <nav className="nv mono" aria-label="Footer">
            {nav.map((n) => (
              <a key={n.label} className={n.on ? "on" : undefined} href={n.href}>
                {n.label} <span>·</span>
              </a>
            ))}
          </nav>

          <div className="box ci">
            <dl>
              <div><dt className="mono">Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
              <div><dt className="mono">X</dt><dd><a href={profile.x}>{profile.xLabel}</a></dd></div>
              <div><dt className="mono">LinkedIn</dt><dd><a href={profile.linkedin}>{profile.linkedinLabel}</a></dd></div>
              <div><dt className="mono">Location</dt><dd>{profile.location}</dd></div>
            </dl>
          </div>
        </div>

        <div className="book mono">
          <a href={profile.whatsapp}>Start a conversation on WhatsApp →</a>
        </div>

        <div className="copy mono">
          <svg className="fbadge" viewBox="0 0 160 160" role="img" aria-label="Stellar, Talent Nation, Learn2earn, Miva">
            <defs>
              <path id="circ2" d="M80 80 m-60 0 a60 60 0 1 1 120 0 a60 60 0 1 1 -120 0" />
            </defs>
            <circle className="core" cx="80" cy="80" r="76" />
            <text>
              <textPath href="#circ2" textLength="372" lengthAdjust="spacing">
                Stellar ★ Talent Nation ★ Learn2earn ★ Miva ★{" "}
              </textPath>
            </text>
            <text className="st" x="80" y="90" textAnchor="middle">AI</text>
          </svg>
          <span>© 2026 {profile.name}</span>
        </div>
      </div>
      <div className="water" aria-hidden="true">Aboyeji</div>
    </footer>
  );
}
