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
    case "threads": return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802.756-1.081 1.753-1.502 3.132-1.502.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137 0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994 1 2.034 4.482 0 8.044 0 9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79 0 4.143 2.254 6.343 5.63 6.343 2.777 0 4.847-1.443 4.847-3.556 0-1.438-1.208-2.127-1.27-2.127-.236 1.234-.868 3.31-3.644 3.31-1.618 0-3.013-1.118-3.013-2.582 0-2.09 1.984-2.847 3.55-2.847.586 0 1.294.04 1.663.114 0-.637-.54-1.728-1.9-1.728-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416 0 .878 1.043 1.168 1.6 1.168 1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"/></svg>;
    case "youtube": return <svg {...common}><path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6.1 3.5-6.1 3.5Z"/></svg>;
    case "linkedin": return <svg {...common}><path fill="currentColor" d="M5.2 8.4a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.4 10h3.6v10.6H3.4zM9 10h3.4v1.5h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.5v5.4h-3.6v-4.8c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v4.9H9z"/></svg>;
    case "x": return <svg {...common}><path fill="currentColor" d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.7 6.5 21H3.4l7.3-8.4L2.8 3h6.5l4.5 6 5.1-6Zm-1.1 16h1.7L8.2 4.9H6.4L17.8 19Z"/></svg>;
    case "mail": return <svg {...common} viewBox="0 0 24 24" aria-hidden="true"><path className="apple-mail-mark" fill="currentColor" d="M3 5.8A2.8 2.8 0 0 1 5.8 3h12.4A2.8 2.8 0 0 1 21 5.8v12.4a2.8 2.8 0 0 1-2.8 2.8H5.8A2.8 2.8 0 0 1 3 18.2V5.8Zm2.1.1 6.9 5.4 6.9-5.4H5.1Zm13.8 2.5-6.3 4.9a1 1 0 0 1-1.2 0L5.1 8.4v9.8h13.8V8.4Z"/><path className="apple-mail-wing" d="M5.5 17.2c3.2-4.6 6.8-6.4 12.9-7.3-2.7 2.1-4.7 4.3-6 7.3-1.8-1-3.9-1-6.9 0Z" fill="currentColor"/></svg>;
    default: return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg>;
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
  const [activeSection, setActiveSection] = useState("#hero");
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

  useEffect(() => {
    const sectionIds = site.navigation.map((item) => item.href).filter((href) => href.startsWith("#"));
    const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(`#${visible.target.id}`);
    }, { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => sectionObserver.observe(section));
    return () => sectionObserver.disconnect();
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
            {site.navigation.map((item) => <a key={item.label} href={item.href} className={activeSection === item.href ? "is-active" : ""} aria-current={activeSection === item.href ? "location" : undefined}>{item.label}</a>)}
          </nav>
          <a className="nav-contact" href="#connect">{site.navigationButton} <span>↗</span></a>
          <button className="mobile-menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
            <span></span><span></span>
          </button>
          <div className={`mobile-menu-overlay${mobileMenuOpen ? " is-open" : ""}`} aria-hidden={!mobileMenuOpen}>
          <nav className="mobile-menu-links" aria-label="Mobile navigation links">
            {site.navigation.map((item, index) => <a key={item.label} href={item.href} className={activeSection === item.href ? "is-active" : ""} onClick={() => { setActiveSection(item.href); setMobileMenuOpen(false); }}><span>0{index + 1}</span>{item.label}<b>↗</b></a>)}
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
          <img src="/heroPng.png" alt="Zero Middles services illustration" />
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
        <img className="founder-mobile-image" src="/founder1.jpeg" alt="Kartik Yadav, founder of Zero Middles" />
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
