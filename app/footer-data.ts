import { projects } from "./projects";
import { CV, EMAIL, GITHUB, KBI_SOURCE, LINKEDIN } from "./shared";

// The build year: a static export stamps the year of its last deploy.
const YEAR = new Date().getFullYear();

export type FooterLink = { label: string; href: string };
export type FooterData = {
  title: string;
  note?: string;
  address: string;
  mailto: string;
  action: string;
  copy: { label: string; copied: string; failed: string };
  name: string;
  lede?: string;
  columns: { title: string; links: FooterLink[] }[];
  year: number;
  legal: string;
  credits?: FooterLink;
  cv?: FooterLink;
};

// The footer's words and links.
export const footer: FooterData = {
  title: "Hiring a remote frontend developer? Email me.",
  note: "I work from Jakarta in UTC+7, and I'm open to full-time remote roles.",
  address: "dadinurardhi@gmail.com",
  mailto: EMAIL,
  action: "Email me about a role",
  cv: { label: "Read my CV", href: CV },
  copy: { label: "Copy the address", copied: "Address copied.", failed: "Copy failed. Select the address instead." },
  name: "Dadi Nur Ardhi",
  lede: "I build frontends at Weekend Inc. for Ayo Toko and Ayo Mitra SRC, and look after Kode Bank Indonesia.",
  columns: [
    { title: "Work", links: projects.map((p) => ({ label: p.short, href: `#work-${p.slug.replace(/^\d+-/, "")}` })) },
    { title: "Open source", links: [{ label: "Kode Bank Indonesia", href: "#dataset" }, { label: "How it is built", href: "#build" }, { label: "Source on GitHub", href: KBI_SOURCE }] },
    { title: "Profiles", links: [{ label: "GitHub", href: GITHUB }, { label: "LinkedIn", href: LINKEDIN }] },
  ],
  year: YEAR,
  legal: "Product names and logos are trademarks of their owners.",
};
