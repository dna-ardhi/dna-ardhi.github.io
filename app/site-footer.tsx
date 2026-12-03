import CopyEmail from "./copy-email";
import type { FooterData } from "./footer-data";
import type { CSSProperties } from "react";
import { Arrow } from "./shared";

// footer.closing: the dealt close (close-word) and the directory (footer-statement), drawn from one data object.
export default function SiteFooter({ data }: { data: FooterData }) {
  return (
    <footer className="footer closing footer--statement g2m" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div><h2 id="close-h">{data.title}</h2>{data.note && <p className="closing__note">{data.note}</p>}<CopyEmail address={data.address} labels={data.copy} /></div>
            <div className="closing__actions"><a className="btn btn--primary" href={data.mailto}>{data.action}<Arrow /></a>{data.cv && <a className="link" href={data.cv.href}>{data.cv.label}</a>}</div>
          </div>
          <p className="close__word" aria-hidden="true" style={{ "--chars": data.name.length } as CSSProperties}>{data.name}</p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top"><span className="mark" data-mark="ring" aria-hidden="true"></span>{data.name}</a>
              {data.lede && <p className="footer__lede">{data.lede}</p>}
            </div>
            {data.columns.length > 0 && (
              <div className="span-8 footer__cols">
                {data.columns.map((c, i) => (
                  <div className="footer__col" key={`${i}-${c.title}`}>
                    <h3>{c.title}</h3>
                    <ul>{c.links.map((l, j) => <li key={`${j}-${l.href}`}><a href={l.href}>{l.label}</a></li>)}</ul>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="footer__legal">
            <span>&copy; {data.year} {data.name} &nbsp; {data.legal}</span>
            {data.credits && <a className="credits" href={data.credits.href}>{data.credits.label}</a>}
          </div>
        </div>
      </div>
    </footer>
  );
}
