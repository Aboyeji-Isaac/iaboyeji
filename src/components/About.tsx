import { links, skills } from "../data";
import { ConclaveMark } from "./ConclaveMark";

export default function About() {
  return (
    <section className="blk" id="about" aria-labelledby="ab">
      <div className="wrap">
        <div className="lab mono"><b id="ab">About me</b><span>© 2026</span></div>
        <p className="statement">
          I'm a developer who treats user experience and accessibility as a top priority.
        </p>
        <div className="bio">
          <p>
            I'm also an open-source contributor addict. Right now I contribute to the Stellar ecosystem
            and a few other blockchain platforms.
          </p>
          <p>
            With my colleagues at <a href={links.learn2earn}>Learn2earn</a>, I'm working on several
            projects, including <a href={links.conclave}>Conclave</a>
            <ConclaveMark size={24} />.
          </p>
        </div>

        <div className="about-row">
          <div className="trusted">
            <p className="k mono">Building with</p>
            <ul>
              {skills.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href}>
                      <b className="nm">
                        {s.name}
                        {s.conclave && <ConclaveMark size={28} />}
                      </b>
                      <span>{s.label}</span>
                    </a>
                  ) : (
                    <>
                      {s.name} <span>{s.label}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="tile">
            <span className="chip mono">52 public repos</span>
            <img
              src="/img/about.webp"
              width={900}
              height={1203}
              loading="lazy"
              alt="Aboyeji Isaac in round glasses, looking to the left"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
