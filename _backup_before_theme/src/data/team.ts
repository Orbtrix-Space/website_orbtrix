/* ==========================================================================
   The people building Orbtrix, grouped as founders, engineering, advisors.

   Nothing in a bio may go beyond what was supplied: no degrees, titles,
   missions, numbers or awards that were not given to us.
   ========================================================================== */

/** Which group a person sits in on the Team page. */
export type PersonLabel = "FOUNDER" | "ENGINEERING" | "ADVISOR";

export interface Person {
  name: string;
  /** The role, as it appears under the name on the card. */
  role: string;
  label: PersonLabel;
  /** 2–4 sentences. Professional profile, not a social-media bio. */
  bio: string;
  /** 2–4 tags, and only ones the supplied background actually supports. */
  expertise: string[];
  photo?: string;
  linkedin?: string;
}

export const PEOPLE: Person[] = [
  {
    name: "Aswin Sunil",
    role: "Co-founder, CEO and CTO",
    label: "FOUNDER",
    bio: "Aswin leads Orbtrix and its technology. He worked on spacecraft mission planning and operations at Digantara and Aadyah Space before starting the company. At Orbtrix he leads the architecture of Project E, our AI model and DISHA.",
    expertise: ["Mission Planning", "Mission Operations", "Space Systems"],
    photo: "/team/aswin.jpg",
    linkedin: "https://www.linkedin.com/in/aswin-sunil-1681341a1/",
  },
  {
    name: "Aaron Steephen",
    role: "Co-founder and COO",
    label: "FOUNDER",
    bio: "Aaron is an aerospace engineer. He worked at Accenture (Umlaut) before Orbtrix. At Orbtrix he runs operations and turns our technology into products customers can use.",
    expertise: ["Aerospace Engineering", "Operations"],
    photo: "/team/aaron.jpg",
    linkedin: "https://www.linkedin.com/in/aaron-steephen-934297201/",
  },
  {
    name: "Akhila A",
    role: "AI Scientist",
    label: "ENGINEERING",
    bio: "Akhila works on machine learning and decision making. At Orbtrix she builds the AI models that let satellites act on what they see.",
    expertise: ["AI/ML", "Intelligent Systems"],
    photo: "/team/akhila.jpg",
  },
  {
    name: "Jilsha Saji",
    role: "Systems Engineer",
    label: "ENGINEERING",
    bio: "Jilsha is a systems engineer with a background in mechanical and thermal systems for aerospace. At Orbtrix she works on how our payload and terminal fit together as one system.",
    expertise: ["Systems Engineering", "Mechanical Systems", "Thermal Systems"],
    photo: "/team/jilsha.jpg",
    linkedin: "https://www.linkedin.com/in/jilsha-saji-79809b291/",
  },
  {
    name: "Salinimol T A",
    role: "Mission Planning Engineer",
    label: "ENGINEERING",
    bio: "Salinimol is a flight dynamics and astrodynamics engineer. She worked on orbital analysis and mission operations at Digantara. At Orbtrix she works on mission planning.",
    expertise: ["Flight Dynamics", "Astrodynamics", "Mission Planning"],
    photo: "/team/salinimol.jpg",
    linkedin: "https://www.linkedin.com/in/salinimol-t-a-1a9990290/",
  },
  {
    name: "Pushpak Jagtap",
    role: "Advisor, Autonomy and control",
    label: "ADVISOR",
    bio: "Pushpak is faculty at IISc. He works on autonomy, control and cyber-physical systems, and advises Orbtrix on autonomy and control.",
    expertise: ["Autonomy", "Control", "Cyber-Physical Systems"],
    photo: "/team/pushpak.jpg",
  },
  {
    name: "Rahul Dandamudi",
    role: "Advisor, Principal at Meta",
    label: "ADVISOR",
    bio: "Rahul is a Principal at Meta. He advises Orbtrix on strategy and growth.",
    expertise: ["Strategy", "Growth"],
    photo: "/team/rahul.jpg",
  },
  {
    name: "Dakshayani B P",
    role: "Advisor, Flight and mission planning",
    label: "ADVISOR",
    bio: "Dakshayani is a space scientist and former ISRO professional. She advises Orbtrix on flight and mission planning.",
    expertise: ["Flight Planning", "Mission Planning"],
    photo: "/team/dakshayani.jpg",
  },
  {
    name: "S. Arulmozhi",
    role: "Technology Advisor",
    label: "ADVISOR",
    bio: "Arulmozhi is an aerospace and avionics expert from the Indian space programme. He advises Orbtrix on spacecraft systems and technology.",
    expertise: ["Avionics", "Spacecraft Systems"],
    photo: "/team/arulmozhi.jpg",
  },
];

/** Section groups on the People page, in order. */
export const GROUPS: { label: PersonLabel; title: string }[] = [
  { label: "FOUNDER", title: "Founders" },
  { label: "ENGINEERING", title: "Engineering" },
  { label: "ADVISOR", title: "Advisors" },
];

export const BACKED_BY = ["Incubated at FSID, IISc", "NVIDIA Inception", "AWS Activate"];
export const BACKGROUND = ["Digantara", "Aadyah Space", "Accenture (Umlaut)"];

/* ==========================================================================
   Page copy
   ========================================================================== */

export const PEOPLE_INTRO = {
  mark: { ident: "PEOPLE", cmd: "team = orbtrix()" },
  heading: "The people building Orbtrix.",
  lead: "A small team in Bengaluru working on AI, space systems and mission planning.",
};

export const PEOPLE_CLOSING = {
  mark: { ident: "ORBTRIX", cmd: "build()" },
  heading: ["We are building a constellation.", "Come build it with us."],
  lead: "We are hiring an RF engineer to lead terminal work. More roles coming.",
  primary: { label: "See open roles", href: "/careers" },
  secondary: { label: "Talk to us", href: "/contact" },
};
