import { projects } from "./projects";
import { CV, EMAIL, GITHUB, LINKEDIN } from "./shared";

// The build year: a static export stamps the year of its last deploy.
const YEAR = new Date().getFullYear();

export type FooterLink = { label: string; href: string };
export type FooterData = {
  title: string;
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
};

// The footer's words and links.
export const footer: FooterData = {
  title: "Hiring, or just want to say hi? Email me",
  address: "dadinurardhi@gmail.com",
  mailto: EMAIL,
  action: "Email me about a role",
  copy: { label: "Copy the address", copied: "Address copied.", failed: "Copy failed. Select the address instead." },
  name: "Dadi Nur Ardhi",
  lede: "Thanks for stopping by. I build frontends for the Ayo Toko app and look after Kode Bank Indonesia.",
  columns: [
    { title: "Open source", links: [{ label: "Kode Bank Indonesia", href: "#dataset" }, { label: "How it is built", href: "#build" }, { label: "Source on GitHub", href: "https://github.com/dna-ardhi/kode-bank-indonesia" }] },
    { title: "Product work", links: projects.map((p) => ({ label: p.short, href: p.link ?? "#work" })) },
    { title: "Profiles", links: [{ label: "GitHub", href: GITHUB }, { label: "LinkedIn", href: LINKEDIN }, { label: "CV", href: CV }] },
    { title: "Page", links: [{ label: "About", href: "#about" }, { label: "Experience", href: "#experience" }, { label: "Stack", href: "#stack" }] },
  ],
  year: YEAR,
  legal: "Product names and logos are trademarks of their owners",
  credits: { label: "Photographs via Wikimedia Commons", href: "credits.html" },
};
