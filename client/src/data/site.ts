/* Site chrome: navigation, footer, contact. */
import { PRODUCTS, productHref } from "@/data/products";

export const CAREERS_URL = "https://orbtrix.zohorecruit.in/jobs/Careers";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

/** Company menu: two columns, as in the reference. */
export const COMPANY_MENU: { title: string; links: NavLink[] }[] = [
  {
    title: "Learn",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Newsroom", href: "/news" },
      { label: "Roadmap", href: "https://projecte.orbtrix.space", external: true },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: CAREERS_URL, external: true },
    ],
  },
];

export const PRODUCTS_ABOUT =
  "Software that runs the mission, AI built for space, and the hardware that runs it in orbit.";

/** Flat list for the mobile menu and anything else that needs every page. */
export const NAV: NavLink[] = [
  ...PRODUCTS.map((p) => ({ label: p.name, href: productHref(p.slug) })),
  { label: "Project E", href: "/project-e" },
  ...COMPANY_MENU.flatMap((c) => c.links),
];

export const EARLY_ACCESS_URL = "https://forms.office.com/r/btRMdhuk4E";

export const CONTACT = {
  email: "info@orbtrix.space",
  company: "Orbtrix Space Private Limited",
  address: [
    "No: 1190/1, Fourth Floor,",
    "Sector 3, HSR Layout,",
    "Bengaluru, Karnataka 560102,",
    "India",
  ],
  /** Where the team works: the incubation centre at IISc. */
  office: [
    "Indian Institute of Science,",
    "Innovation Centre, Campus,",
    "near Maramma Circle,",
    "near J.N. Tata Auditorium,",
    "Malleshwaram,",
    "Bengaluru, Karnataka 560012,",
    "India",
  ],
  incubatedAt: "Foundation for Science Innovation and Development (FSID), Indian Institute of Science",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Sector%203%2C%20HSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102&output=embed",
};

/** Social accounts, shown as icons in the footer. An empty href shows the icon without a link. */
export const SOCIALS: { label: string; icon: "linkedin" | "instagram" | "youtube" | "x"; href: string }[] = [
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/orbtrix/" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/orbtrix_space" },
  { label: "YouTube", icon: "youtube", href: "" },
  { label: "X", icon: "x", href: "" },
];

/** Products listed in the footer: the released software and the hardware. */
const FOOTER_PRODUCTS = ["disha", "netra", "nexus", "spaceshield"];

export const FOOTER: { title: string; links: NavLink[] }[] = [
  {
    title: "Products",
    links: PRODUCTS.filter((p) => FOOTER_PRODUCTS.includes(p.slug)).map((p) => ({ label: p.name, href: productHref(p.slug) })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Newsroom", href: "/news" },
      { label: "Roadmap", href: "https://projecte.orbtrix.space", external: true },
      { label: "Careers", href: CAREERS_URL, external: true },
    ],
  },
];

/** Ecosystem and partners, shown as logos only. The name is the logo's alt text.
    tall: a logo taller than it is wide, given more height so it reads at the same weight. */
export const BACKERS: { name: string; logo: string; tall?: boolean }[] = [
  { name: "Foundation for Science Innovation and Development, established by IISc", logo: "/Logos_Partners/fsid.png", tall: true },
  { name: "IISc", logo: "/Logos_Partners/iisc.png", tall: true },
  { name: "NVIDIA Inception", logo: "/Logos_Partners/nvidia-inception.png" },
  { name: "AWS", logo: "/Logos_Partners/aws.png" },
  { name: "PierSight", logo: "/Logos_Partners/piersight.png" },
];
