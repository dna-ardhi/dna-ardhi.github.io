// Work cards, read at build time from content/projects/*.md (see the README there).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { deepStrictEqual as eq, throws } from "node:assert/strict";

export type Project = {
  slug: string;
  title: string;
  short: string;
  link?: string;
  blurb: string;
  image?: string;
  mock?: string;
  caption?: string;
  alt?: string;
  diagram?: Record<string, unknown>;
};

const DIR = join(process.cwd(), "content/projects");
const ICONS = join(process.cwd(), "public/assets/icons");
const KEYS = ["title", "short", "link", "image", "mock", "caption", "diagram", "label", "icon", "alt"];

type Node = { label: string; icon?: string };

// Reads the fixed frontmatter format documented in content/projects/README.md; anything else throws.
export function parseProject(text: string, file: string, iconExists = (name: string) => existsSync(join(ICONS, `ui-${name}.svg`))): Project {
  const fail = (line: number, msg: string): never => {
    throw new Error(`content/projects/${file}${line ? `:${line}` : ""}: ${msg}`);
  };
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  if (lines[0].trim() !== "---") fail(1, 'must start with a "---" line');
  const end = lines.indexOf("---", 1);
  if (end < 0) fail(0, 'frontmatter has no closing "---" line');

  const meta: Record<string, string> = {};
  const parts: Node[] = [];
  let inParts = false;
  const node = (s: string, n: number): Node => {
    const i = s.lastIndexOf(":");
    const label = (i < 0 ? s : s.slice(0, i)).trim();
    const icon = i < 0 ? undefined : s.slice(i + 1).trim() || undefined;
    if (!label) fail(n, "empty label");
    if (icon && !/^[a-z0-9-]+$/.test(icon)) fail(n, `icon "${icon}" should be a lowercase Lucide name like calendar-range`);
    if (icon && !iconExists(icon)) fail(n, `icon "${icon}" is missing: download it from https://lucide.dev/icons/${icon} and save it as public/assets/icons/ui-${icon}.svg`);
    return { label, icon };
  };

  for (let i = 1; i < end; i++) {
    const n = i + 1;
    const line = lines[i].replace(/\s+#.*$/, "").trimEnd(); // " # comment"; a "#" inside a URL is kept
    if (!line.trim()) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item) {
      if (!inParts) fail(n, 'a "- " list item belongs under "parts:"');
      parts.push(node(item[1], n));
      continue;
    }
    const kv = line.match(/^([a-z]+):\s*(.*)$/);
    if (!kv) fail(n, `can't read this line; expected "key: value" or "  - Label: icon"`);
    const [, key, value] = kv!;
    inParts = key === "parts";
    if (inParts) {
      if (value) fail(n, 'put each part on its own "  - Label: icon" line under "parts:"');
      continue;
    }
    if (!KEYS.includes(key)) fail(n, `unknown key "${key}"; use ${KEYS.join(", ")} or parts`);
    if (!value) fail(n, `"${key}" is empty`);
    meta[key] = value;
  }

  if (!meta.title) fail(0, '"title" is required');
  const visual = meta.image ?? meta.mock;
  if (!visual && meta.diagram !== "hub" && meta.diagram !== "tree") fail(0, '"diagram" must be hub or tree (or give "image" or "mock")');
  if (meta.diagram && meta.diagram !== "hub" && meta.diagram !== "tree") fail(0, '"diagram" must be hub or tree');
  if (meta.image && (!/^\w[\w./-]*\.(jpe?g|png|webp|avif)$/.test(meta.image) || meta.image.includes(".."))) fail(0, '"image" must be a relative path under public/, like work/gladcrew.jpg');
  if (meta.image && !existsSync(join(process.cwd(), "public", meta.image))) fail(0, `"image" file public/${meta.image} is missing`);
  if (meta.mock && !/^[a-z0-9-]+$/.test(meta.mock)) fail(0, '"mock" must be a fragment name like ayo-wrap');
  if (meta.image && !meta.alt) fail(0, '"alt" is required with "image"');
  if (meta.diagram && !parts.length) fail(0, '"parts" needs at least one "  - Label: icon" line');
  if (meta.link && !/^https?:\/\//.test(meta.link)) fail(0, '"link" must start with http:// or https://');
  const blurb = lines.slice(end + 1).join(" ").replace(/\s+/g, " ").trim();
  if (!blurb) fail(0, "the paragraph after the frontmatter is empty");

  const short = meta.short ?? meta.title;
  const ui = ({ label, icon }: Node) => (icon ? { label, icon: `ui:${icon}` } : { label });
  const centre = ui({ label: meta.label ?? short, icon: meta.icon && node(`x:${meta.icon}`, 0).icon });
  const names = parts.map((p) => p.label);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
  const alt = meta.alt ?? `${centre.label} ${meta.diagram === "hub" ? "connects" : "branches into"} ${list}.`;
  const diagram = !meta.diagram ? undefined :
    meta.diagram === "hub"
      ? { layout: "hub", motion: { pulse: "none" }, alt, center: centre, spokes: parts.map(ui) }
      : { layout: "tree", motion: { pulse: "none" }, alt, root: { ...centre, children: parts.map(ui) } };

  return { slug: file.replace(/\.md$/, ""), title: meta.title, short, link: meta.link, blurb, image: meta.image, mock: meta.mock, caption: meta.caption, alt: meta.alt, diagram };
}

export function loadProjects(): Project[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .sort()
    .map((f) => parseProject(readFileSync(join(DIR, f), "utf8"), f));
}

export const projects = loadProjects();

// Self-check: `yarn check:projects` (node runs this file directly).
if (process.argv[1]?.endsWith("projects.ts")) {
  const ok = () => true;
  const md = (front: string, body = "Text.") => `---\n${front}\n---\n${body}\n`;
  const p = parseProject(md("title: T # c\nshort: S\nlink: https://x.dev/#a\ndiagram: hub\nicon: gift\nparts:\n  - A: users\n  - B"), "01-t.md", ok);
  eq(p.link, "https://x.dev/#a");
  eq(p.diagram, { layout: "hub", motion: { pulse: "none" }, alt: "S connects A and B.", center: { label: "S", icon: "ui:gift" }, spokes: [{ label: "A", icon: "ui:users" }, { label: "B" }] });
  eq(parseProject(md("title: T\ndiagram: tree\nparts:\n  - A"), "t.md", ok).diagram, { layout: "tree", motion: { pulse: "none" }, alt: "T branches into A.", root: { label: "T", children: [{ label: "A" }] } });
  throws(() => parseProject(md("title: T\ndiagram: hub\nparts:\n  - A: nope"), "t.md", () => false), /t\.md:5: icon "nope" is missing/);
  throws(() => parseProject(md("title: T\ndiagram: pie\nparts:\n  - A"), "t.md", ok), /must be hub or tree/);
  eq(parseProject(md("title: T\nmock: ayo-wrap\ncaption: C"), "t.md", ok).mock, "ayo-wrap");
  throws(() => parseProject(md("title: T\nimage: ../x.jpg\nalt: A"), "t.md", ok), /relative path/);
  throws(() => parseProject(md("title: T"), "t.md", ok), /give "image" or "mock"/);
  throws(() => parseProject(md("title: T\ncolour: red\ndiagram: hub\nparts:\n  - A"), "t.md", ok), /t\.md:3: unknown key "colour"/);
  throws(() => parseProject(md("title: T\ndiagram: hub\nparts:\n  - A", ""), "t.md", ok), /paragraph .* is empty/);
  console.log(`projects ok: ${projects.map((x) => x.slug).join(", ")}`);
}
