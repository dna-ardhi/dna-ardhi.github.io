import type { Viewport } from "next";
import KitScripts from "./kit-scripts";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#dfdedb",
};

const title = "Dadi Nur Ardhi: frontend developer in Jakarta, open to remote roles";
const description =
  "Portfolio of a React and Angular developer who has built the Ayo Toko app since 2022, with the open Kode Bank Indonesia dataset.";

// set before the first paint: the hero's words wait for motion.js, the moments for their loader
const enter =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-ground="sky"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content="React, Angular and TypeScript developer in Jakarta (GMT+7), looking for a full-time remote role." />
        <meta property="og:image" content="share.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="favicon.svg" type="image/svg+xml" />
        {/* <link rel="canonical" href="https://[the client's domain]/"> once the domain is known */}
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="assets/system.css" />
        <link rel="stylesheet" href="assets/ui/cards.css" />
        <link rel="stylesheet" href="assets/motion/motion.css" />
        <link rel="stylesheet" href="assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="assets/layout/layout.css" />
        <link rel="stylesheet" href="assets/icons/icon.css" />
        <link rel="stylesheet" href="assets/ui/base.css" />
        <link rel="stylesheet" href="assets/ui/window/fragment.css" />
        <link rel="stylesheet" href="assets/ui/code/fragment.css" />
        <link rel="stylesheet" href="assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="page.css" />
        <script dangerouslySetInnerHTML={{ __html: enter }} />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="assets/moments/moments.js" />
        <link rel="modulepreload" href="assets/moments/lib.js" />
        <link rel="modulepreload" href="assets/moments/pinned-chapters/moment.js" />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
