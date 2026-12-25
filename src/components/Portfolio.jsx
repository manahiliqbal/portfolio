import { useEffect, useMemo, useRef, useState } from 'react';
import {
  about as aboutData,
  caseStudies,
  certifications,
  education,
  experience,
  hero,
  heroMilestone,
  heroStats,
  human,
  navSections,
  projects,
  sectionCopy,
  services,
  skillClusters,
} from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { IconBrandGithub, IconBrandLinkedin, IconCheck, IconFolder, IconMapPin } from './icons';
import SiteNav from './SiteNav';
import NotebookDecor, { PaperPin } from './NotebookDecor';
import EmbeddingScatter from './EmbeddingScatter';
import FlowDiagram from './FlowDiagram';
import { sectionDecors } from '../data/sectionDecors';
import '../styles/portfolio.css';
import '../styles/redesign.css';

function MixedText({ parts }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return <span key={index}>{part}</span>;
    if (part.stat) {
      return (
        <span key={index} className="stat">
          {part.stat}
        </span>
      );
    }
    return null;
  });
}

function ProjectLinks({ links }) {
  const items = [
    ['live', 'Live'],
    ['github', 'GitHub'],
    ['demo', 'Demo'],
  ].filter(([key]) => links?.[key]);
  if (!items.length) return null;
  return (
    <div className="card-links">
      {items.map(([key, label]) => (
        <a key={key} className="card-link" href={links[key]} target="_blank" rel="noopener noreferrer">
          {label} →
        </a>
      ))}
    </div>
  );
}

function Tags({ items }) {
  return (
    <div className="tag-row">
      {items.map((tag) => (
        <span key={tag} className="pill">
          <span className="pill-mark" aria-hidden="true">+</span> {tag}
        </span>
      ))}
    </div>
  );
}

function CaseStudy({ study, index }) {
  return (
    <article className={`case-study${index === 0 ? ' case-study--lead' : ''}`} id={`work-${study.id}`}>
      <header className="case-head">
        <span className="case-index">{String(index + 1).padStart(2, '0')}</span>
        <div className="case-titles">
          <div className="case-title-row">
            <h3 className="case-title">{study.name}</h3>
            {study.badge && <span className="project-badge">{study.badge}</span>}
          </div>
          <p className="case-kicker">{study.kicker}</p>
        </div>
      </header>

      <dl className="case-metrics">
        {study.metrics.map((m) => (
          <div key={m.label} className="case-metric">
            <dt className="case-metric-value">{m.value}</dt>
            <dd className="case-metric-label">{m.label}</dd>
          </div>
        ))}
      </dl>

      <FlowDiagram caption={study.diagram.caption} steps={study.diagram.steps} size={index === 0 ? 'large' : 'default'} />

      <div className="case-body">
        <div>
          <p className="case-label">The problem</p>
          <p className="case-text">{study.problem}</p>
          <p className="case-label">My role</p>
          <p className="case-text">{study.role}</p>
        </div>
        <div>
          <p className="case-label">What I built</p>
          <ul className="case-list">
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="case-foot">
        <Tags items={study.tags} />
        <ProjectLinks links={study.links} />
      </footer>
    </article>
  );
}

function RoleList({ roles }) {
  return (
    <div className="role-list">
      {roles.map((role) => (
        <div key={role.title} className="role">
          <div className="role-head">
            <span className="role-title">{role.title}</span>
            <span className="role-period">{role.period}</span>
          </div>
          <ul className="timeline-points">
            {role.points.map((parts, pi) => (
              <li key={pi}>
                <MixedText parts={parts} />
              </li>
            ))}
          </ul>
          {role.stack && (
            <div className="timeline-stack">
              {role.stack.map((tech) => (
                <span key={tech} className="pill">
                  <span className="pill-mark" aria-hidden="true">+</span> {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ num, title, subtitle }) {
  return (
    <header className="section-heading">
      <span className="section-num">{num}</span>
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}

function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement('textarea');
      field.value = email;
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      document.body.removeChild(field);
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button type="button" className="btn btn-ghost" onClick={copy}>
        {copied ? 'Copied ✓' : 'Copy email'}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </>
  );
}

function Reveal({ children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal${shown ? ' reveal--in' : ''}`}>
      {children}
    </div>
  );
}

function NotebookSurface({ children, className = '', decorKey, bgLayer, reveal = true }) {
  const decors = decorKey ? sectionDecors[decorKey] : null;

  return (
    <div className={`notebook-surface ${className}`.trim()}>
      <div className="notebook-margin" aria-hidden="true" />
      {decors && <NotebookDecor items={decors} />}
      {bgLayer}
      <div className="notebook-content">
        {reveal ? <Reveal>{children}</Reveal> : children}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const sectionIds = useMemo(() => navSections.map((s) => s.id), []);
  const activeId = useActiveSection(sectionIds);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNav activeId={activeId} />

      <main id="main">
        <section id="home" className="panel panel-hero">
          <NotebookSurface
            className="notebook-surface--hero"
            decorKey="hero"
            bgLayer={<EmbeddingScatter />}
            reveal={false}
          >
            <div className="hero-centered">
              <span className="hero-status-pill">
                <span className="hero-status-dot" aria-hidden="true" />
                {hero.highlights.find((item) => item.label === 'Availability')?.value}
              </span>

              <h1 className="hero-name" aria-label={`${hero.name} ${hero.nameLast}`}>
                <span className="hero-name-first" aria-hidden="true">
                  {[...hero.name].map((ch, i) => (
                    <span key={i} className="hero-letter" style={{ '--i': i }}>
                      {ch}
                    </span>
                  ))}
                </span>{' '}
                <span className="hero-name-last" aria-hidden="true">
                  {[...hero.nameLast].map((ch, i) => (
                    <span key={i} className="hero-letter" style={{ '--i': i + hero.name.length }}>
                      {ch}
                    </span>
                  ))}
                  <svg className="hero-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none">
                    <path
                      d="M3 15 C 50 4, 105 21, 160 10 S 255 5, 297 13"
                      pathLength="1"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>

              <p className="hero-role-line">
                {hero.role} · {hero.highlights.find((item) => item.label === 'Focus')?.value}
              </p>

              <p className="hero-lead">
                {hero.tagline}. {hero.bio}
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  See my work
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Get in touch
                </button>
                {hero.resumeUrl && (
                  <a className="btn btn-ghost" href={hero.resumeUrl} download>
                    Résumé ↓
                  </a>
                )}
              </div>

              <dl className="hero-stats">
                {heroStats.map((stat, i) => (
                  <div key={stat.label} className="hero-stat" style={{ '--i': i }}>
                    <dt className="hero-stat-value">{stat.value}</dt>
                    <dd className="hero-stat-label">{stat.label}</dd>
                    <dd className="hero-stat-note">{stat.note}</dd>
                  </div>
                ))}
              </dl>
              <p className="hero-milestone">
                <span aria-hidden="true">✦</span> {heroMilestone}
              </p>
            </div>
            <button
              type="button"
              className="scroll-cue"
              aria-label="Scroll to About"
              onClick={() =>
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span className="scroll-cue-label">scroll</span>
              <span className="scroll-cue-line" aria-hidden="true" />
            </button>
          </NotebookSurface>
        </section>

        <section id="about" className="panel panel-alt">
          <NotebookSurface decorKey="about">
            <SectionHeading num="01" title={aboutData.title} subtitle={aboutData.subtitle} />
            <div className="about-grid">
              <div className="about-copy">
                {aboutData.paragraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              <div className="focus-card">
                <div className="focus-card-pin" aria-hidden="true">
                  <PaperPin color="red" size={32} />
                </div>
                <p className="focus-card-label">Areas of focus</p>
                <ul className="focus-list">
                  {aboutData.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

          </NotebookSurface>
        </section>

        <section id="work" className="panel">
          <NotebookSurface decorKey="projects">
            <SectionHeading num="02" title="Selected work" subtitle={sectionCopy.work.subtitle} />
            <div className="case-stack">
              {caseStudies.map((study, i) => (
                <CaseStudy key={study.id} study={study} index={i} />
              ))}
            </div>

            <h3 className="subsection-title">{sectionCopy.sideProjects.title}</h3>
            <div className="mini-grid">
              {projects.map((project) => (
                <article key={project.name} className="mini-card">
                  <div className="mini-head">
                    <h4 className="mini-title">{project.name}</h4>
                    {project.badge && <span className="project-badge">{project.badge}</span>}
                  </div>
                  <p className="mini-body">{project.body}</p>
                  <p className="mini-impact">{project.impact}</p>
                  <Tags items={project.tags} />
                  <ProjectLinks links={project.links} />
                </article>
              ))}
            </div>
          </NotebookSurface>
        </section>

        <section id="experience" className="panel panel-alt">
          <NotebookSurface decorKey="experience">
            <SectionHeading num="03" title="Experience" subtitle={sectionCopy.experience.subtitle} />
            <div className="timeline">
              {experience.map((job) => (
                <article key={job.org} className="timeline-item">
                  <div className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-meta">
                    {job.period && <span className="timeline-period">{job.period}</span>}
                    <span className="timeline-location">{job.location}</span>
                  </div>
                  <h3 className="timeline-title">{job.org}</h3>
                  {job.roles.length > 1 && (
                    <ol className="ladder" aria-label="Promotions">
                      {[...job.roles].reverse().map((role) => (
                        <li key={role.title} className="ladder-step">
                          <span className="ladder-title">{role.title}</span>
                          <span className="ladder-date">{role.period.split(' – ')[0]}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  <RoleList roles={job.roles} />
                </article>
              ))}
            </div>
          </NotebookSurface>
        </section>

        <section id="skills" className="panel panel-compact">
          <NotebookSurface decorKey="skills">
            <SectionHeading num="04" title="Skills &amp; tools" subtitle={sectionCopy.skills.subtitle} />
            <div className="skills-compact">
                            <dl className="skill-rows">
                {skillClusters.map((cluster) => (
                  <div key={cluster.label} className="skill-row">
                    <dt className="skill-row-label">{cluster.label}</dt>
                    <dd className="skill-row-items">{cluster.skills.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </NotebookSurface>
        </section>

        <section id="services" className="panel panel-alt">
          <NotebookSurface decorKey="skills">
            <SectionHeading num="05" title="Work with me" subtitle={sectionCopy.services.subtitle} />
            <div className="service-grid">
              {services.map((service, i) => (
                <article key={service.title} className="service-card" style={{ '--tilt': `${i % 2 ? 0.6 : -0.6}deg` }}>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-pitch">{service.pitch}</p>
                  <p className="service-proof">
                    <span>Proof:</span> {service.proof}
                  </p>
                </article>
              ))}
            </div>
            <div className="service-cta">
              <a
                className="btn btn-primary"
                href={`mailto:${sectionCopy.contact.email}?subject=${encodeURIComponent('Project enquiry')}`}
              >
                Tell me about your project
              </a>
            </div>
          </NotebookSurface>
        </section>

        <section id="credentials" className="panel panel-compact">
          <NotebookSurface decorKey="education">
            <SectionHeading num="06" title="Education & certifications" subtitle={sectionCopy.credentials.subtitle} />
            <article className="degree-card">
              <div>
                <p className="degree-school">{education.school}</p>
                <p className="degree-name">{education.degree}</p>
                <p className="degree-period">{education.period}</p>
              </div>
              <div className="degree-score">
                <span className="degree-gpa">{education.gpa}</span>
                <span className="degree-gpa-label">CGPA</span>
                {education.honors && <span className="degree-honor">✦ {education.honors}</span>}
              </div>
            </article>

            <h3 className="subsection-title cred-subtitle">Certifications</h3>
            <ul className="cert-list cred-certs">
              {certifications.map((cert) => {
                const Body = cert.url ? 'a' : 'div';
                return (
                  <li key={`${cert.course}-${cert.provider}`} className="cert-item">
                    <Body
                      className={`cert-body${cert.url ? ' cert-body--link' : ''}`}
                      {...(cert.url ? { href: cert.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <IconCheck className="cert-check" size={14} />
                      <span className="cert-text">
                        <span className="cert-course">{cert.course}</span>
                        <span className="cert-provider">{cert.provider}</span>
                      </span>
                      {cert.url && (
                        <span className="cert-arrow" aria-hidden="true">
                          ↗
                        </span>
                      )}
                    </Body>
                  </li>
                );
              })}
            </ul>
          </NotebookSurface>
        </section>

        {/*
        <section id="life" className="panel">
          <NotebookSurface decorKey="life">
            <SectionHeading
              num="06"
              title={human.title}
              subtitle={sectionCopy.life.subtitle}
            />
            <div className="human-layout">
              <p className="human-intro">{human.intro}</p>

              <div className="human-grid">
                <div className="human-current">
                  <h3 className="human-card-title">Right now</h3>
                  <ul className="human-current-list">
                    {human.currently.map((item) => (
                      <li key={item.label}>
                        <span className="human-current-emoji" aria-hidden="true">
                          {item.emoji}
                        </span>
                        <span>
                          <span className="human-current-label">{item.label}</span>
                          <span className="human-current-value">{item.value}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="human-loves">
                  <h3 className="human-card-title">Also</h3>
                  <ul className="human-loves-list">
                    {human.loves.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </NotebookSurface>
        </section>
        */}

        <section id="contact" className="panel panel-contact">
          <NotebookSurface decorKey="contact">
            <SectionHeading num="07" title="Contact" />
            <div className="contact-layout">
              <div className="contact-invite">
                <p className="contact-invite-title">{sectionCopy.contact.invite}</p>
                <p className="contact-invite-text">{sectionCopy.contact.intro}</p>
                <ul className="contact-reasons">
                  {sectionCopy.contact.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
                <p className="contact-location">
                  <IconMapPin size={13} /> {sectionCopy.contact.location}
                </p>
              </div>

              <div className="contact-card">
                <p className="contact-card-label">Write to me</p>
                <a className="contact-card-email" href={`mailto:${sectionCopy.contact.email}`}>
                  {sectionCopy.contact.email}
                </a>
                <div className="contact-card-actions">
                  <a className="btn btn-primary" href={`mailto:${sectionCopy.contact.email}`}>
                    Send email
                  </a>
                  <CopyEmailButton email={sectionCopy.contact.email} />
                </div>
                <ul className="contact-links">
                  <li>
                    <a href={hero.contacts.find((c) => c.icon === 'linkedin')?.href} target="_blank" rel="noopener noreferrer">
                      <IconBrandLinkedin size={16} />
                      <span className="contact-link-name">LinkedIn</span>
                      <span className="contact-link-value">{hero.contacts.find((c) => c.icon === 'linkedin')?.value}</span>
                      <span className="contact-link-arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                  <li>
                    <a href={hero.contacts.find((c) => c.icon === 'github')?.href} target="_blank" rel="noopener noreferrer">
                      <IconBrandGithub size={16} />
                      <span className="contact-link-name">GitHub</span>
                      <span className="contact-link-value">{hero.contacts.find((c) => c.icon === 'github')?.value}</span>
                      <span className="contact-link-arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                  {hero.resumeUrl && (
                    <li>
                      <a href={hero.resumeUrl} download>
                        <IconFolder size={16} />
                        <span className="contact-link-name">Résumé</span>
                        <span className="contact-link-value">PDF, one page</span>
                        <span className="contact-link-arrow" aria-hidden="true">↓</span>
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </NotebookSurface>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          <span className="squiggle">~</span> Manahil Iqbal · AI Engineer · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
