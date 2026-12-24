import React, { useEffect, useState } from "react";
import { site } from "./src/siteContent";

/* ============================================================
   ICONS
   ============================================================ */

function ArrowIcon() {
  return (
    <svg
      className="arrow-icon"
      viewBox="0 0 1024 1024"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M643.968 256.896c16.981333 0.256 32.768 0.725333 45.824 2.645333 12.885333 1.834667 29.909333 5.973333 43.989333 18.986667 14.592 13.482667 19.541333 30.421333 21.76 42.965333 2.133333 12.032 2.816 26.538667 3.456 40.405334 1.408 29.824 3.328 73.514667 5.290667 117.248 1.962667 43.776 3.925333 87.68 5.376 117.973333 2.901333 61.013333 3.541333 61.866667 4.48 67.84 1.408 9.173333 3.328 23.637333 5.333333 40.490667a42.666667 42.666667 0 1 1-84.778666 9.941333 1183.616 1183.616 0 0 0-4.906667-37.461333c-1.706667-11.093333-2.517333-16.384-5.376-76.8-1.450667-30.464-3.413333-74.453333-5.376-118.186667l-2.048-44.586667c-36.394667 27.562667-96.554667 73.344-156.16 120.874667a7320.021333 7320.021333 0 0 0-163.242667 134.741333c-33.877333 28.714667-34.816 29.866667-35.797333 30.848-2.944 2.773333-6.016 5.418667-8.149333 7.253334a42.666667 42.666667 0 1 1-55.594667-64.725334c2.474667-2.133333 3.84-3.370667 4.949333-4.394666 3.029333-2.901333 5.802667-5.546667 39.381334-34.048a7393.28 7393.28 0 0 1 165.248-136.405334c66.986667-53.418667 134.570667-104.533333 168.832-130.474666l25.301333-19.2c-5.205333-0.256-11.52-0.469333-19.2-0.597334-68.821333-1.109333-202.410667 0.426667-269.952 1.194667l-68.053333 0.768a42.666667 42.666667 0 0 1 0-85.333333h0.682666l7.466667-0.085334 58.965333-0.682666c66.986667-0.725333 201.984-2.304 272.298667-1.194667z" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.6V13h2.7v8z" />
    </svg>
  ),
  threads: (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802.756-1.081 1.753-1.502 3.132-1.502.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137 0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994 1 2.034 4.482 0 8.044 0 9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79 0 4.143 2.254 6.343 5.63 6.343 2.777 0 4.847-1.443 4.847-3.556 0-1.438-1.208-2.127-1.27-2.127-.236 1.234-.868 3.31-3.644 3.31-1.618 0-3.013-1.118-3.013-2.582 0-2.09 1.984-2.847 3.55-2.847.586 0 1.294.04 1.663.114 0-.637-.54-1.728-1.9-1.728-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416 0 .878 1.043 1.168 1.6 1.168 1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6.1 3.5-6.1 3.5Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M5.2 8.4a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.4 10h3.6v10.6H3.4zM9 10h3.4v1.5h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.5v5.4h-3.6v-4.8c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v4.9H9z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.7 6.5 21H3.4l7.3-8.4L2.8 3h6.5l4.5 6 5.1-6Zm-1.1 16h1.7L8.2 4.9H6.4L17.8 19Z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
    </svg>
  ),
};

/* ============================================================
   SECTIONS (in the same order as the page)
   ============================================================ */

function ServiceCard({ image, title, subtitle }) {
  return (
    <article
      className="service-card"
      style={{ backgroundImage: `url(${image})` }}
      aria-label={`${title}: ${subtitle}`}
    >
      <div className="service-card-info">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <a className="service-card-btn" href="#contact-form" aria-label={`Explore ${title}`}>
          <ArrowIcon />
        </a>
      </div>
    </article>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const review = site.testimonials[active];

  const move = (direction) => {
    setActive((i) => (i + direction + site.testimonials.length) % site.testimonials.length);
    setExpanded(false);
  };

  const toggleExpanded = () => setExpanded((open) => !open);

  return (
    <section className="testimonials" id="testimonials">
      <h2>
        {site.testimonialsSection.headingStart} <em>{site.testimonialsSection.headingAccent}</em>
      </h2>
      <div className="testimonial-layout">
        <button
          className="testimonial-arrow"
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous testimonial"
        >
          ←
        </button>

        <article className="testimonial-main" key={active}>
          <h3 className="testimonial-name">{review.name}</h3>
          <div
            className="testimonial-quote"
            role="button"
            tabIndex={0}
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse testimonial" : "Expand testimonial"}
            onClick={toggleExpanded}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleExpanded();
              }
            }}
          >
            <p className={expanded ? "is-expanded" : "is-clamped"}>“{review.quote}”</p>
          </div>
          {review.detail && <span className="testimonial-detail">{review.detail}</span>}
        </article>

        <button
          className="testimonial-arrow"
          type="button"
          onClick={() => move(1)}
          aria-label="Next testimonial"
        >
          →
        </button>
      </div>
    </section>
  );
}

function ContactForm() {
  const { contact } = site;
  const [selectedInterest, setSelectedInterest] = useState(contact.interestOptions[0]);
  const recipientEmail =
    contact.interestEmails?.[selectedInterest] || contact.formEndpoint;
  const formAction = recipientEmail.startsWith("http")
    ? recipientEmail
    : `${contact.formEndpointBase}${recipientEmail}`;

  return (
    <section className="contact" id="contact-form">
      <div className="contact-intro">
        <span className="eyebrow">{contact.eyebrow}</span>
        <h2 className="contact-title">
          {contact.titleFirstLine}
          <br />
          <em>{contact.titleAccent}</em>
        </h2>
        <div
          className="social-row contact-socials"
          id="stay-in-touch"
          aria-label="Connect with Zero Middles"
        >
          {site.socials.map((item) => (
            <a
              key={item.label}
              className={`social-link social-${item.network}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              title={item.label}
            >
              {SOCIAL_ICONS[item.network]}
            </a>
          ))}
        </div>
      </div>

      <form className="contact-form" action={formAction} method="POST">
        <div className="form-heading">
          <span>{contact.formHeading}</span>
          <span className="form-required">{contact.requiredNote}</span>
        </div>

        <input type="hidden" name="_subject" value={contact.formSubject} />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />

        <div className="form-row">
          <label>
            Your name
            <input required name="name" placeholder="Name" autoComplete="name" />
          </label>
          <label>
            Email address
            <input required type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </label>
        </div>

        <div className="form-row">
          <label>
            Phone number
            <input name="phone" placeholder="+91" autoComplete="tel" />
          </label>
          <label>
            I'm interested in
            <select
              name="interest"
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
            >
              {contact.interestOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Your message
          <textarea
            required
            name="message"
            rows="4"
            placeholder="Share a little about what you're looking for..."
          />
        </label>

        <div className="form-submit-row">
          <button type="submit" className="btn-dark">
            {contact.submitText} <ArrowIcon />
          </button>
          <small>{contact.submitNote}</small>
        </div>
      </form>
    </section>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  // Smooth fade-in as sections enter the viewport.
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".hero h1, .hero-btn, .service-card, .about, .founder, .testimonials, .contact, .footer"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -25px 0px" }
    );

    targets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(i % 4) * 70}ms`);
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Highlight the active section link in the navigation bar.
  useEffect(() => {
    const sections = site.navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveSection(`#${current.target.id}`);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenuTo = (href) => {
    setActiveSection(href);
    setMenuOpen(false);
  };

  return (
    <main className="page" id="top">
      {/* HEADER */}
      <header className="header">
        <div className="nav">
          <a className="brand" href="#top" aria-label={`${site.brandName} home`}>
            <img className="brand-logo" src={site.logo} alt="" aria-hidden="true" />
            <span>{site.brandName}</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {site.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href ? "is-active" : undefined}
                aria-current={activeSection === item.href ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="nav-cta" href="#connect">
            {site.navCta} <ArrowIcon />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
            <nav className="mobile-menu-links" aria-label="Mobile navigation links">
              {site.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={activeSection === item.href ? "is-active" : undefined}
                  onClick={() => closeMenuTo(item.href)}
                >
                  {item.label}
                </a>
              ))}
              <a className="mobile-menu-cta" href="#connect" onClick={() => setMenuOpen(false)}>
                {site.navCta} <ArrowIcon />
              </a>
            </nav>
            <p className="mobile-menu-note">{site.mobileMenuNote}</p>
          </div>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="hero" id="hero">
        <div className="hero-copy">
          <h1>
            {site.hero.firstLine}
            <br />
            <em>{site.hero.secondLine}</em>
          </h1>
          <div className="hero-intro">
            <p>{site.hero.description}</p>
            <a className="btn-dark hero-btn" href={site.hero.buttonHref}>
              {site.hero.buttonText} <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <img src={site.hero.image} alt={site.hero.imageAlt} />
        </div>
      </section>

      {/* 2. SERVICES */}
      <section className="services" id="projects">
        <div className="services-heading">
          <span className="eyebrow">{site.servicesSection.eyebrow}</span>
          <h2>
            {site.servicesSection.headingStart} <em>{site.servicesSection.headingAccent}</em>
          </h2>
          <p>{site.servicesSection.description}</p>
        </div>
        <div className="services-grid">
          {site.services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      {/* 3. ABOUT */}
      <section className="about" id="about">
        <div className="about-inner">
          <h2 className="about-title">{site.about.title}</h2>
          <div className="about-quote">
            {site.about.paragraphs.map((text) => (
              <p key={text}>“{text}”</p>
            ))}
          </div>
          <a className="about-btn" href={site.about.linkHref}>
            {site.about.linkText} <ArrowIcon />
          </a>
        </div>
      </section>

      {/* 4. FOUNDER */}
      <section className="founder" id="connect">
        <img className="founder-mobile-img" src={site.founder.mobileImage} alt={site.founder.imageAlt} />
        <div
          className="founder-bg"
          role="img"
          aria-label={site.founder.imageAlt}
          style={{ backgroundImage: `url('${site.founder.desktopImage}')` }}
        />
        <div className="founder-copy">
          <h2>{site.founder.name}</h2>
          <p>{site.founder.summary}</p>
          <p className="founder-role">{site.founder.role}</p>
          <a
            className="founder-btn"
            href={site.founder.buttonHref}
            target={/^https?:\/\//.test(site.founder.buttonHref) ? "_blank" : undefined}
            rel={/^https?:\/\//.test(site.founder.buttonHref) ? "noreferrer" : undefined}
          >
            {site.founder.buttonText} <ArrowIcon />
          </a>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <Testimonials />

      {/* 6. CONTACT FORM & SOCIAL LINKS */}
      <ContactForm />

      {/* 7. FOOTER */}
      <footer className="footer" id="footer">
        <div className="footer-wordmark" aria-label={site.brandName}>
          {site.brandName}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.footer.copyrightName}. All rights reserved.
          </span>
          <div>
            <a href="#connect">{site.footer.ctaLabel}</a>
            <a href="#contact-form">{site.footer.contactLabel}</a>
          </div>
          <a href="#top">{site.footer.backToTopLabel} ↑</a>
        </div>
      </footer>
    </main>
  );
}
