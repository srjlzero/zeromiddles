import React, { useEffect, useState } from "react";
import "./styles.css";
import { site, enquiryOptions } from "./siteContent";

// PROPERTY CARD — layout is in styles.css; property content is in siteContent.js.
function ProjectCard({ image, title, subtitle }) {
  return (
    <article
      className="project-card property-card"
      style={{ backgroundImage: `url(${image})` }}
      aria-label={`${title}: ${subtitle}`}
    >
      <div className="property-info">
        <div className="property-copy">
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <a className="property-card-button" href="#contact-form" aria-label={`Explore ${title}`}>↗</a>
      </div>
    </article>
  );
}

// SOCIAL ICONS — the icon artwork lives here; names and links live in siteContent.js.
function SocialMark({ network }) {
  const common = { viewBox: "0 0 24 24", role: "img", "aria-hidden": true };
  switch (network) {
    case "instagram": return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.6" cy="6.7" r="1.2" fill="currentColor"/></svg>;
    case "facebook": return <svg {...common}><path fill="currentColor" d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.6V13h2.7v8z"/></svg>;
    case "threads": return <svg {...common}><path d="M18.7 10.2c-.5-4.1-2.8-6.2-6.7-6.2-4.3 0-6.8 2.7-6.8 7.8 0 5.3 2.4 8.2 6.9 8.2 3.5 0 5.8-1.8 5.8-4.6 0-2.5-1.8-4.1-4.8-4.1-2.4 0-3.9 1.1-3.9 2.9 0 1.4 1 2.3 2.6 2.3 1.8 0 3-1.2 3.3-3.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M12 7.5c2.6 0 4.1 1.3 4.1 3.7 0 3.7-1.9 6-4.8 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>;
    case "youtube": return <svg {...common}><path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6.1 3.5-6.1 3.5Z"/></svg>;
    case "linkedin": return <svg {...common}><path fill="currentColor" d="M5.2 8.4a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.4 10h3.6v10.6H3.4zM9 10h3.4v1.5h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.5v5.4h-3.6v-4.8c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v4.9H9z"/></svg>;
    case "x": return <svg {...common}><path fill="currentColor" d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.7 6.5 21H3.4l7.3-8.4L2.8 3h6.5l4.5 6 5.1-6Zm-1.1 16h1.7L8.2 4.9H6.4L17.8 19Z"/></svg>;
    case "mail": return <svg {...common}><rect x="2.5" y="4.5" width="19" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>;
    default: return <svg {...common}><path d="M20.5 11.8a8.3 8.3 0 0 1-12.3 7.3L3 20l1-5a8.3 8.3 0 1 1 16.5-3.2Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M8.5 8.2c.4-.5.8-.4 1.1.1l1 1.7c.2.4.1.7-.3 1l-.5.5c.7 1.4 1.7 2.3 3.1 3l.5-.6c.3-.4.6-.5 1-.2l1.7.9c.5.3.5.7.2 1.1-.6.9-1.5 1.3-2.5 1.1-3.2-.7-6.3-3.8-7-7-.2-.7.5-1.4 1.7-1.6Z" fill="currentColor"/></svg>;
  }
}

function SocialIconLink({ item }) {
  return <a className={`social-icon-link social-${item.network}`} href={item.href} target={item.network === "mail" ? undefined : "_blank"} rel="noreferrer" aria-label={item.label} title={item.label}><SocialMark network={item.network} /></a>;
}

// CONTACT FORM — change the recipient and form endpoint in siteContent.js.
function ContactForm() {
  return (
    <section className="contact-section" id="contact-form">
      <div className="contact-intro">
        <span className="section-eyebrow">LET'S BEGIN</span>
        <h2 className="contact-title">Start a<br /><em>conversation</em></h2>
        <p className="contact-lede">Tell us a little about what you're looking for. We'll take it from there.</p>
             </div>
      <form className="contact-form" action={site.contact.formEndpoint} method="POST">
        <div className="form-card-heading">
          <span>YOUR DETAILS</span>
          <span className="form-required-note">* REQUIRED</span>
        </div>
        <input type="hidden" name="_subject" value="New website enquiry — Zero Middles" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <div className="form-row">
          <label>Your name<input required name="name" placeholder="Name" autoComplete="name" /></label>
          <label>Email address<input required type="email" name="email" placeholder="you@example.com" autoComplete="email" /></label>
        </div>
        <div className="form-row">
          <label>Phone number<input name="phone" placeholder="+91" autoComplete="tel" /></label>
          <label>I'm interested in
            <select name="interest">
              {enquiryOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        </div>
        <label>Your message<textarea required name="message" rows="4" placeholder="Share a little about what you're looking for..." /></label>
        <div className="form-submit-row"><button type="submit" className="black-button">SEND ENQUIRY <span>↗</span></button><small>We’ll be in touch soon.</small></div>
      </form>
    </section>
  );
}

// TESTIMONIALS — edit names and quotes in siteContent.js.
function Testimonials() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const review = site.testimonials[active];
  const move = (direction) => {
    setActive((current) => (current + direction + site.testimonials.length) % site.testimonials.length);
    setExpanded(false);
  };
  return <section className="testimonials-section" id="testimonials">
    {/* <span className="section-eyebrow">KIND WORDS</span> */}
    <h2>Experiences That Speak <em>for Themselves</em></h2>
    <div className="testimonial-layout">
      <button className="testimonial-arrow testimonial-prev" type="button" onClick={() => move(-1)} aria-label="Previous testimonial">←</button>
      <article className="testimonial-main" key={active}>
        <h3 className="testimonial-name">{review.name}</h3>
        <div
          className={`testimonial-quote-card ${expanded ? "is-expanded" : ""}`}
          role="button"
          tabIndex={0}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse testimonial" : "Expand testimonial"}
          onClick={() => setExpanded((value) => !value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setExpanded((value) => !value);
            }
          }}
        >
          <p className={expanded ? "testimonial-expanded" : "testimonial-clamped"}>“{review.quote}”</p>
          {!expanded && <span className="testimonial-expand-hint" aria-hidden="true"></span>}
        </div>
        <span className="testimonial-detail">{review.detail}</span>
      </article>
      <button className="testimonial-arrow testimonial-next" type="button" onClick={() => move(1)} aria-label="Next testimonial">→</button>
    </div>
    {/* <p className="demo-note">Editable sample copy — replace with genuine, approved client testimonials.</p> */}

  </section>;
}

// PAGE LAYOUT — the sections are arranged below in the same order as the website.
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const nodes = document.querySelectorAll(".hero h1, .hero-explore-button, .project-card, .about-section, .connect-section, .testimonials-section, .contact-section, .social-connect, footer");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -25px 0px" });
    nodes.forEach((node, index) => {
      node.classList.add("reveal-on-scroll");
      node.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="site-shell" id="top">
      <header className="site-header luxury-header">
        <div className="nav-primary">
          <a className="brand" href="#top" aria-label="Zero Middles home">
            <img className="brand-symbol" src="/blk.svg" alt="" aria-hidden="true" />
            <span>{site.brandName}</span>
          </a>
          <nav className="nav-secondary" aria-label="Main navigation">
            {site.navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
          </nav>
          <a className="nav-contact" href="#connect">{site.navigationButton} <span>↗</span></a>
          <button className="mobile-menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
            <span></span><span></span>
          </button>
          <div className={`mobile-menu-overlay${mobileMenuOpen ? " is-open" : ""}`} aria-hidden={!mobileMenuOpen}>
          <nav className="mobile-menu-links" aria-label="Mobile navigation links">
            {site.navigation.map((item, index) => <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)}><span>0{index + 1}</span>{item.label}<b>↗</b></a>)}
            <a className="mobile-menu-cta" href="#connect" onClick={() => setMobileMenuOpen(false)}>{site.navigationButton} <span>↗</span></a>
          </nav>
          <p className="mobile-menu-footer">Thoughtful living, made simpler.</p>
          </div>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="hero hero-text-only" id="hero">
        <div className="hero-copy">
          {/* <span className="hero-kicker"><i /> A MORE CONSIDERED WAY TO LIVE</span> */}
          <h1>{site.hero.firstLine}<br /><em>{site.hero.secondLine}</em></h1>
          <div className="hero-intro">
            <p>Discover a smarter way to access everyday services. From real estate and mobility to food, travel, shopping and home services, Zero Middles brings everything together through one connected platform.</p>
            <div className="hero-actions">
              <a className="black-button hero-explore-button" href="#projects">{site.hero.button} <span>↗</span></a>
              {/* <a className="hero-secondary-link" href="#about">Discover our approach <span>↗</span></a> */}
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <img src={site.properties[0].image} alt="Zero Middles hero visual" />
        </div>
      </section>

      {/* 2. PROPERTY CATEGORIES */}
      <section className="project-section" id="projects">
        <div className="services-section-heading">
          <span className="section-eyebrow">EVERYDAY NEEDS, THOUGHTFULLY CONNECTED</span>
          <h2>Services for a <em>Better Everyday</em></h2>
          <p>Explore the services that bring more ease to everyday life.</p>
        </div>
        <div className="project-strip">{site.properties.map((project) => <ProjectCard key={project.title} {...project} />)}</div>
      </section>

      {/* 3. ABOUT ZERO MIDDLES */}
      <section className="about-section" id="about">
        <div className="about-inner">
          <h2 className="about-title">{site.about.eyebrow}</h2>
          <div className="about-quote-card">
            {site.about.paragraphs.map((paragraph) => <p key={paragraph}>“{paragraph}”</p>)}
          </div>
          <a href="#projects" className="about-link">{site.about.linkText} <span>↗</span></a>
        </div>
      </section>

      {/* 4. FOUNDER */}
      <section className="connect-section founder-fullbleed" id="connect">
        <div
          className="founder-portrait"
          role="img"
          aria-label="Founder portrait photograph"
          style={{ backgroundImage: `url('${site.founder.image}')` }}
        />
        <div className="connect-copy">
          <span className="section-eyebrow">{site.founder.eyebrow}</span>
          <h2>{site.founder.name}</h2>
          <p>{site.founder.summary}</p>
          <p className="founder-signoff">{site.founder.role}</p>
          <a className="founder-button" href="#contact-form">{site.founder.button} <span>↗</span></a>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <Testimonials />

      {/* 6. CONTACT FORM */}
      <ContactForm />

      {/* 7. SOCIAL LINKS */}
      <section className="social-connect" id="stay-in-touch" aria-label="Connect with Zero Middles">
        <div className="social-heading"><h2 className="social-title">Stay in touch</h2></div>
        <div className="footer-socials">{site.socials.map((item) => <SocialIconLink key={item.label} item={item} />)}</div>
      </section>

      {/* 8. FOOTER */}
      <footer className="minimal-footer" id="footer">
        <div className="footer-topline">
                    <span>{site.footer.tagline}</span>
         
        </div>
        <div className="footer-wordmark" aria-label={site.brandName}>{site.brandName}</div>
               <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.footer.copyrightName}. All rights reserved.</span>
          <div><a href="#connect">{site.footer.joinLinkText}</a><a href="#contact-form">{site.footer.contactLabel}</a></div>
          <a href="#top">{site.footer.backToTopLabel} ↑</a>
        </div>
      </footer>
    </main>
  );
}
