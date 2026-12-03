import type { CSSProperties } from "react";
import { footer } from "./footer-data";
import SiteFooter from "./site-footer";
import CopyEmail from "./copy-email";
import { Arrow, CV, EMAIL, GITHUB, KBI, KBI_SOURCE, LINKEDIN } from "./shared";
import { projects } from "./projects";
import { CODE, MOCKS, WINDOW } from "./fragments";

/* type: software (a developer's portfolio; the work shown is software)
   deal: hero triptych, nav nav-centre (dealt nav-cards: no photographs for its cards), close close-word,
   footer footer-statement, rhythm surface-pairs, buttons solid, mark ring, lit ground sky,
   palette stone-blueprint, type host
   effect: grain-gradient, the one [data-visual] frame in #stack (held still), behind the four tools and their lines
   moments: none. pinned-chapters in #build was cut in critique round 3: two pinned screens gave the side
   project more room than the job, so the build is now one screen of three steps
   work: a picture per project (gladcrew.com's sign-in screen; a labelled drawing of Ayo Wrap, never real data)
   order: the job first (Work, Experience) and the side project after it; About and the awards live in Experience,
   so no screen sits half empty, and the stand-in Jakarta photograph went with them */

const css = (o: Record<string, string | number>) => o as CSSProperties;

const stack = [
  { id: "react", name: "React", side: "Since 2021", line: "At Weekend Inc. now; before that at Batam Software Digital, and with Redux at Glints Academy." },
  { id: "angular", name: "Angular", side: "Since 2023", line: "At Weekend Inc., on its React and Angular apps." },
  { id: "typescript", name: "TypeScript", side: "Since 2023", line: "At Weekend Inc., and in Kode Bank Indonesia's build, schema and tests." },
  { id: "nodejs", name: "Node.js", side: "Since 2022", line: "Socket.io and an Electron desktop app at Batam Software Digital; Express and NestJS on servers." },
];

export default function Home() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top"><span className="mark" data-mark="ring" aria-hidden="true"></span>Dadi Nur Ardhi</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#work">Work</a></div>
            <div className="nav__item"><a className="nav__link" href="#experience">Experience</a></div>
            <div className="nav__item"><a className="nav__link" href="#stack">Stack</a></div>
            <div className="nav__item"><a className="nav__link" href="#dataset">Open source</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={EMAIL}>Email me about a role</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--triptych" data-enter="" aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="span-5">
              <h1 id="hero-h">Frontend developer, React and Angular. Remote from Jakarta (UTC+7).</h1>
              <p className="hero__lead">I&rsquo;m Ardhi. I&rsquo;ve been a frontend developer at Weekend Inc. since 2023, building the Ayo Toko and Ayo Mitra SRC apps in React, Angular and TypeScript. I work in UTC+7 and I&rsquo;m open to full-time remote roles.</p>
              <div className="btn-row hero__actions"><a className="btn btn--primary" href={EMAIL}>Email me about a role<Arrow /></a></div>
              <CopyEmail address={footer.address} labels={footer.copy} quiet />
              <p className="hero__links hero__links--quiet"><a className="link" href={GITHUB}>GitHub</a><a className="link" href={LINKEDIN}>LinkedIn</a><a className="link" href={CV}>CV</a></p>
            </div>
            <div className="ly-collage span-6 start-7" data-pause-label="the hero pieces" role="img" aria-label="Pieces of the work: Ayo Wrap in words, the Kode Bank Indonesia JSON and a payout form that reads it, then two awards and the first code, both from 2021">
              <div className="ly-collage__set is-on">
                <div className="ly-piece pc-card pc-wrap" style={css({ left: "4%", top: "8%", width: "48%" })}>
                  <small>Ayo Toko app</small>
                  <strong>Ayo Wrap</strong>
                  <span>A year in review for the app&rsquo;s users, in the style of Spotify Wrapped.</span>
                </div>
                <div className="ly-piece pc-card" style={css({ left: "40%", top: "46%", width: "48%" })}>
                  <b>My part</b>
                  <span className="ln"><span>Its settings in the admin app</span></span>
                  <span className="ln"><span>The Lottie animation player</span></span>
                  <span className="ln"><span>In-app microsite</span></span>
                </div>
              </div>
              <div className="ly-collage__set" aria-hidden="true">
                <div className="ly-piece pc-code" style={css({ left: "4%", top: "0%", width: "48%" })}>
                  <span className="pc-tab">v1/by-id/bca.json</span>
                  <pre>{`{
  "display_name": "BCA",
  "bank_code": "014",
  "bic": "CENAIDJA",
  "bi_fast": true,
  "account_number": {
    "label": "Nomor rekening"
  },
  "verified": true
}`}</pre>
                </div>
                <div className="ly-piece pc-card" style={css({ left: "58%", top: "10%", width: "38%" })}>
                  <b>meta.json</b>
                  <span className="ln"><span>All</span><em>136</em></span>
                  <span className="ln"><span>Banks</span><em>127</em></span>
                  <span className="ln"><span>E-wallets</span><em>9</em></span>
                  <span className="ln"><span>Verified</span><em>106</em></span>
                </div>
                <div className="ly-piece pc-card pc-form" style={css({ left: "48%", top: "58%", width: "48%", height: "38%" })}>
                  <b>Send a payout</b>
                  <span className="lbl">Bank or e-wallet</span><span className="field">BCA · 014</span>
                  <span className="lbl">Nomor rekening</span><span className="field field--empty"></span>
                </div>
              </div>
              <div className="ly-collage__set" aria-hidden="true">
                <div className="ly-piece pc-card" style={css({ left: "4%", top: "4%", width: "52%" })}>
                  <b>Two awards in 2021</b>
                  <span className="ln"><span>Best Product Showcase Team</span><em>Glints</em></span>
                  <span className="ln"><span>Best Project</span><em>Elective</em></span>
                </div>
                <div className="ly-piece pc-card" style={css({ left: "48%", top: "56%", width: "48%" })}>
                  <b>Glints Academy</b>
                  <strong className="pc-big">First code, 2021</strong>
                  <span className="lbl">React with Redux and Axios</span>
                </div>
              </div>
            </div>
          </div></div>
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">What I&rsquo;ve built</h2>
            </div>
            <div className="grid">
              {/* one card per content/projects/*.md */}
              {projects.map((p) => (
                <article className="card card--row card--open span-6" key={p.slug} id={`work-${p.slug.replace(/^\d+-/, "")}`}>
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  {p.link && <a className="link" href={p.link}>Open the site</a>}
                  <figure className="work__visual">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.image ? <img src={p.image} alt={p.alt} width={1280} height={800} loading="lazy" />
                      : p.mock ? <div className="panel work__mock" role="img" aria-label={`A drawing of ${p.short}: ${p.caption ?? ""}`} dangerouslySetInnerHTML={{ __html: MOCKS[p.mock] }} />
                      : <div className="panel"><div className="dg" data-diagram={JSON.stringify(p.diagram)}></div></div>}
                    {p.caption && <figcaption className="muted">{p.caption}</figcaption>}
                  </figure>
                </article>
              ))}
            </div>
            <p className="work__more">Want something you can open? <a className="link" href="#dataset">Kode Bank Indonesia is live</a></p>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-6 stack-6">
                <h2 id="experience-h">Where I&rsquo;ve worked. <span className="muted">First code in 2021.</span></h2>
                <ul className="rows">
                  <li><span className="rows__name">Frontend Developer, Weekend Inc.</span><p>New features for the Ayo Toko and Ayo Mitra SRC apps, built with stakeholders and UI/UX designers. Jakarta.</p><span className="rows__value">Sep 2023 to now</span></li>
                  <li><span className="rows__name">Frontend Developer, Gladcrew</span><p>A web platform for influencer marketing: KOLs, campaigns, sample shipments and rewards.</p><span className="rows__value rows__value--kind">Freelance</span></li>
                  <li><span className="rows__name">Software Engineer, Batam Software Digital</span><p>A React and Node.js web app with real-time Socket.io, and an Electron desktop app that tracks bank account mutations. Batam.</p><span className="rows__value">Jan to Aug 2022</span></li>
                  <li><span className="rows__name">Frontend Developer Trainee, Glints Academy</span><p>Sweethome, which won Best Product Showcase Team in Batch 16, and See Event, in React with Redux, Axios and Sass-customised Bootstrap.</p><span className="rows__value">Dec 2021 to Mar 2022</span></li>
                  <li><span className="rows__name">UI/UX Designer Trainee, Elective x AmmanMineral</span><p>A WhatsApp redesign in Figma and FigJam, from user feedback. It won Best Project.</p><span className="rows__value">Sep to Oct 2021</span></li>
                </ul>
                <a className="link" href={CV}>Read my CV</a>
              </div>
              <div className="span-5 start-8 stack-6" id="about">
                <div className="stack-4">
                  <h3>A bit about me</h3>
                  <p>I build responsive web and desktop apps in JavaScript, TypeScript, React, Angular and Electron. I turn UI/UX designs into clean, maintainable code, and I like debugging the parts that break, whether I&rsquo;m working alone or with stakeholders and designers.</p>
                  <p>I started coding in 2021 at Glints Academy, run with Binar Academy. I also work with AI coding agents, Claude Code, OpenCode and Kilo Code, to automate the repetitive parts of the job.</p>
                </div>
                <div className="stack-4">
                  <h3 id="certs-h">Certifications</h3>
                  <ul className="rows" aria-labelledby="certs-h">
                    <li><span className="rows__name">Frontend Engineer Certification</span></li>
                    <li><span className="rows__name">UI/UX Design Certification</span></li>
                    <li><span className="rows__name">Courses</span><p>React.js, Node.js, JavaScript, Sass and Git.</p></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="stack-h">Where I&rsquo;ve used my stack</h2>
            </div>
            <div className="frame st-frame fill" data-visual="" data-fx="grain-gradient" data-fx-seed="7" data-fx-params='{"grainMotion":0,"speed":0}' data-fx-palette='{"bg":"#c6d3df","surface":"#d6e0e9","ink":"#25303a","accent":"#3f6a92"}'>
              <ul className="ui st-list">
                {stack.map((t) => (
                  <li className="st-item" key={t.id}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img data-icon={t.id} src={`assets/icons/${t.id}.svg`} alt="" width={40} height={40} loading="lazy" />
                    <span className="st-name"><b>{t.name}</b><small>{t.side}</small></span>
                    <span>{t.line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="muted st-also">Also HTML, CSS, Sass, Bootstrap, Git and Figma.</p>
          </div>
        </section>

        <section className="section ground-surface" id="dataset" aria-labelledby="dataset-h">
          <div className="wrap">
            <div className="grid">
              <h2 className="span-5" id="dataset-h">Bank codes for 136 Indonesian banks and <span className="nowrap">e-wallets</span>. <span className="muted">A side project.</span></h2>
              <div className="span-6 start-7 stack-4">
                <p>I built Kode Bank Indonesia to give each bank and e-wallet its 3-digit code and BIC, as static JSON on GitHub Pages, so a payout form needs no server and no API key. MIT licence.</p>
                <p className="hero__links"><a className="link" href={KBI}>Open the dataset on GitHub Pages</a><a className="link" href={KBI_SOURCE}>Source on GitHub</a></p>
              </div>
            </div>
            <div className="ui app fill" role="group" aria-label="The all.json list of Indonesian banks and e-wallets beside the open by-id/bca.json record: bank code 014, BIC CENAIDJA, verified" data-ui-pause-host="" data-pause-label="the dataset demo">
              <div className="app__pane app__pane--list" dangerouslySetInnerHTML={{ __html: WINDOW }} />
              <div className="app__pane app__pane--open" data-ui-loop="" dangerouslySetInnerHTML={{ __html: CODE }} />
            </div>
          </div>
        </section>

        {/* one screen, three steps side by side, each with its file; the side project stays in support of the job */}
        <section className="section" id="build" aria-labelledby="build-h">
          <div className="wrap kb-build">
            <h2 id="build-h">How Kode Bank Indonesia is built</h2>
            <ol className="kb-steps">
                <li className="kb-step">
                  <h3>Fetches 6 public sources</h3>
                  <p>The sync script reads the BI-FAST, SKNBI and QRIS lists and the OJK bank registers, and keeps each file&rsquo;s SHA-256.</p>
                  <div className="ui ui-panel kb-panel" role="img" aria-label="The six sources in meta.json, each updated on 20 November 2026">
                    <b>meta.json · sources</b>
                    {["bi-fast", "sknbi", "aspi-qris", "ojk-bank-umum", "ojk-bpr", "ojk-bprs"].map((n) => <span className="ln" key={n}><span>{n}</span><em>2026-11-20</em></span>)}
                  </div>
                </li>
                <li className="kb-step">
                  <h3>Builds all.json and 136 by-id files</h3>
                  <p>scripts/build.ts writes all.json, banks.json, ewallets.json, meta.json and one by-id file for each institution.</p>
                  <div className="ui ui-panel kb-panel" role="img" aria-label="The files the build writes: all.json with 136 entries, banks.json with 127, ewallets.json with 9, 136 by-id files and meta.json">
                    <b>v1/</b>
                    <span className="ln"><span>all.json</span><em>136</em></span>
                    <span className="ln"><span>banks.json</span><em>127</em></span>
                    <span className="ln"><span>ewallets.json</span><em>9</em></span>
                    <span className="ln"><span>by-id/</span><em>136 files</em></span>
                    <span className="ln"><span>meta.json</span><em>counts</em></span>
                  </div>
                </li>
                <li className="kb-step">
                  <h3>Checks every release</h3>
                  <p>Ajv validates the output against the JSON schema, then Vitest runs the tests and tsc checks the types.</p>
                  <div className="ui ui-panel kb-panel kb-panel--code" role="img" aria-label="The scripts in package.json: validate, test, typecheck and build">
                    <b>package.json · scripts</b>
                    <pre>{`"validate": "node scripts/validate.ts",
"test": "node scripts/build.ts && vitest run",
"typecheck": "tsc --noEmit",
"build": "node scripts/build.ts"`}</pre>
                  </div>
                </li>
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter data={footer} />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={EMAIL}>Email me about a role</a>
      </nav>
    </>
  );
}
