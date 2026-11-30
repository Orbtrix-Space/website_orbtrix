/* Site chrome: navigation, footer, contact. */
import { PRODUCTS, productHref } from "@/data/products";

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
      { label: "News", href: "/news" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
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
export const CAREERS_URL = "https://orbtrix.zohorecruit.in/jobs/Careers";

export const CONTACT = {
  email: "info@orbtrix.space",
  company: "Orbtrix Space Private Limited",
  address: [
    "No: 1190/1, Fourth Floor,",
    "Sector 3, HSR Layout,",
    "Bengaluru, Karnataka 560102,",
    "India",
  ],
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Sector%203%2C%20HSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102&output=embed",
};

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/orbtrix/" },
  { label: "Instagram", href: "https://www.instagram.com/orbtrix_space" },
];

export const FOOTER: { title: string; links: NavLink[] }[] = [
  {
    title: "Products",
    links: [...PRODUCTS.map((p) => ({ label: p.name, href: productHref(p.slug) })), { label: "Project E", href: "/project-e" }],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "News", href: "/news" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "DISHA Early Adopter Program", href: EARLY_ACCESS_URL, external: true },
      { label: "Legal notices", href: "/legal" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];

/** Backers, shown with a logo where we have one. */
export const BACKERS: { name: string; logo?: string }[] = [
  { name: "Incubated at FSID, IISc", logo: "/Logos_Partners/IISc_Master_Seal_Transparent.png" },
  { name: "NVIDIA Inception", logo: "/Logos_Partners/NV_Inception_Program_Logo_NV_Inception_Logo_H_CMYK.png" },
  { name: "AWS Activate" },
];
