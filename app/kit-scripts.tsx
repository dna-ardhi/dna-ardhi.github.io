"use client";

import { useEffect } from "react";

// The design kit rewrites the DOM (word masks, fragments, diagrams), so it loads only after React has
// hydrated the static markup; loaded earlier, a hydration mismatch would re-render the page and drop its work.
const KIT = [
  "assets/system.js",
  "assets/motion/motion.js",
  "assets/layout/layout.js",
  "assets/diagrams/mount.js",
];

export default function KitScripts() {
  useEffect(() => {
    for (const src of KIT) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
