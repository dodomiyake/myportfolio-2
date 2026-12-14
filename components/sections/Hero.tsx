import { ArrowDown, ArrowUpRight, Download, GitBranch, Link, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const [firstName, ...lastNameParts] = portfolio.name.split(" ");
const lastName = lastNameParts.join(" ");

export function Hero() {
  return (
    <section id="hero" className="hero" data-scene="hero">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">
            <span className="status" /> {portfolio.heroEyebrow}
          </p>
          <h1>
            <span className="hero-name">
              <span className="hero-firstname">{firstName}</span>
              {lastName ? <span className="hero-lastname">{lastName}</span> : null}
            </span>
            <small>
              <span className="sr-only">— </span>
              {portfolio.role}
            </small>
          </h1>
          <p className="hero-line">{portfolio.headline}</p>
          <ul className="proof-strip" aria-label="At a glance">
            {portfolio.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="button primary" href={portfolio.cv} download="Oluwadamilola_Ajayi_CV.pdf">
              Download CV <Download size={17} aria-hidden="true" />
            </a>
            <a className="button ghost" href="#work">
              See selected work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="button ghost" href={portfolio.social.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-contact" aria-label="Contact links">
            <li>
              <a href={`mailto:${portfolio.email}`}>
                <Mail size={16} aria-hidden="true" /> {portfolio.email}
              </a>
            </li>
            <li>
              <a href={portfolio.social.github} target="_blank" rel="noopener noreferrer">
                <GitBranch size={16} aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={portfolio.social.linkedin} target="_blank" rel="noopener noreferrer">
                <Link size={16} aria-hidden="true" /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div className="hero-side">
          <p>SCROLL TO EXPLORE</p>
          <span>01—07</span>
        </div>
      </div>
    </section>
  );
}
