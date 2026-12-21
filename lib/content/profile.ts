// Single source of truth for identity + contact details.
// Consumed by both the v1 site (/v1) and the current site.

export const profile = {
  name: "Leo Nguyen",
  // Kept for search: recruiters and academic records use the full name.
  legalName: "Aurelius (Leo) Nguyen",
  role: "Distributed Systems & AI Engineer",
  location: "Minneapolis, MN",
  email: "nguy5272@umn.edu",
  site: "https://www.madarame.dev",

  // One sentence a recruiter should be able to read in three seconds.
  positioning:
    "Engineer building and researching distributed systems that survive failure, from Raft consensus and fault recovery to production agentic systems and privacy-preserving machine learning.",

  // Used on /about. One short paragraph.
  bio: "I research and build distributed systems, focused on fault tolerance and failure recovery. Before that I shipped agentic systems at Canaan Group. I am an Integrated BS/MS Computer Science student at the University of Minnesota, and I spend most weekends on CTF competitions.",

  // prettier-ignore
  availability: "Open to distributed systems and AI engineering roles and research collaborations. The fastest way to reach me is email.",

  lastUpdated: "December 2026",
} as const;

export type SocialLink = {
  name: string;
  href: string;
  handle: string;
};

export const socials: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/AureliusNguyen",
    handle: "AureliusNguyen",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/aurelius-nguyen",
    handle: "aurelius-nguyen",
  },
  {
    name: "Email",
    href: "mailto:nguy5272@umn.edu",
    handle: "nguy5272@umn.edu",
  },
];

// Path to the resume PDF in /public. The CTA only renders when the file is
// actually there, so this stays inert until one is added.
export const RESUME_PATH = "/resume.pdf";
