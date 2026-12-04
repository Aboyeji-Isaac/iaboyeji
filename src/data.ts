export const profile = {
  name: "Aboyeji Isaac",
  github: "https://github.com/Aboyeji-Isaac",
  githubLabel: "github.com/Aboyeji-Isaac",
  repos: "https://github.com/Aboyeji-Isaac?tab=repositories",
  wrapped: "https://git-wrapped.com/?u=Aboyeji-Isaac&s=day",
  email: "aboyejiisaac@gmail.com",
  x: "https://x.com/AboyejiIsaac",
  xLabel: "x.com/AboyejiIsaac",
  linkedin: "https://www.linkedin.com/in/isaac-aboyeji/",
  linkedinLabel: "linkedin.com/in/isaac-aboyeji",
  whatsapp: "https://wa.me/2349051511567",
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos",
  tagline:
    "Frontend developer and software engineer. I build accessible, user-first products and contribute to open source across the Stellar ecosystem.",
};

export const links = {
  learn2earn: "https://learn2earn.ng/",
  conclave: "https://conclave.com.ng/",
};

export type Skill = {
  name: string;
  label: string;
  href?: string;
  conclave?: boolean;
};

export const skills: Skill[] = [
  { name: "Stellar", label: "Ecosystem" },
  { name: "TypeScript", label: "Language" },
  { name: "Conclave", label: "conclave.com.ng ↗", href: links.conclave, conclave: true },
  { name: "GSAP", label: "Animation" },
  { name: "Codex", label: "AI tooling" },
  { name: "Claude", label: "AI tooling" },
  { name: "Python", label: "Language" },
  { name: "Rust", label: "Some experience, smart contract contributions" },
];

export type Project = {
  title: string;
  href: string;
  initials: string;
  gradient: "g1" | "g2" | "g3" | "g4";
  left: string;
  right: string;
  blurb: string;
  conclave?: boolean;
};

export const projects: Project[] = [
  {
    title: "StellarCore",
    href: "https://stellarcore-chi.vercel.app",
    initials: "SC",
    gradient: "g1",
    left: "TypeScript",
    right: "10★ 91 forks",
    blurb: "An intelligence layer for Stellar anchors, built for the Stellar ecosystem.",
  },
  {
    title: "Conclave",
    href: links.conclave,
    initials: "CN",
    gradient: "g2",
    left: "Web app",
    right: "With Learn2earn",
    blurb:
      "A messaging and collaboration app with direct messages, group rooms, decision tracking and tasks.",
    conclave: true,
  },
  {
    title: "Moregetti",
    href: "https://moregetti.vercel.app/",
    initials: "MG",
    gradient: "g3",
    left: "Website",
    right: "Live on Vercel",
    blurb: "A restaurant website with the menu, story, hours and table reservation requests.",
  },
];

export const stats = [
  { value: 52, label: "Public repos" },
  { value: 91, label: "Forks of StellarCore" },
  { value: 10, label: "Stars on StellarCore" },
  { value: 2023, label: "On GitHub since", plain: true },
];
