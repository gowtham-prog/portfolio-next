import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

const experience = [
  {
    role: "Full Stack Developer",
    company: "NaturalHeroes",
    period: "Oct 2025 — Present · Remote",
    href: "#contact",
    summary:
      "Improving a headless Shopify commerce platform through modern architecture, performance work, and reliable delivery workflows.",
    points: [
      "Led a major architectural overhaul to Next.js 16 with LLM-assisted engineering workflows.",
      "Improved Core Web Vitals and organic-search visibility through frontend performance work.",
      "Built CI/CD regression pipelines that support safer releases in a headless Shopify environment.",
    ],
    stack: ["Headless Shopify", "Next.js", "CI/CD", "Core Web Vitals"],
  },
  {
    role: "Full Stack Developer",
    company: "TryOnLabs.ai",
    period: "Jul 2023 — Present",
    href: "https://playground.tryonlabs.ai/",
    summary:
      "Shipping a full-stack AI product used for virtual try-ons, model swaps, and human model generation.",
    points: [
      "Delivered scalable React and Django applications supporting 600+ daily users.",
      "Reduced backend response times by 40% with Celery and Redis, while accelerating feature delivery through reusable UI and REST APIs.",
      "Built payment, authentication, and cloud delivery foundations with Cashfree, JWT, OAuth 2.0, AWS EC2, and Docker.",
    ],
    stack: ["React", "Django REST", "AWS", "Docker"],
  },
  {
    role: "Headless Shopify Storefront",
    company: "Commerce case study",
    period: "Next.js · Shopify API · Playwright",
    href: "#contact",
    summary:
      "Migrated and modernized a Shopify storefront for stronger performance, SEO, and release confidence.",
    points: [
      "Migrated a storefront from Next.js 12 to the App Router within a one-month delivery window.",
      "Achieved 98 on Vercel Speed Insights and a 100 Lighthouse SEO score through rendering and Core Web Vitals optimization.",
      "Added Playwright end-to-end coverage and deployed supporting services with Dokploy and Google Cloud.",
    ],
    stack: ["Shopify API", "Next.js", "Playwright", "GCP"],
  },
  {
    role: "Backend Developer",
    company: "Bryckel.ai",
    period: "May 2025 — Jul 2025",
    href: "https://bryckel.ai/",
    summary:
      "Built secure backend foundations for an AI-driven real-estate document intelligence platform.",
    points: [
      "Engineered role-based access control, reducing privilege-escalation incidents by 60%.",
      "Built a scalable Rent Manager 12 API data pipeline for listings and lease synchronization.",
    ],
    stack: ["Django", "PostgreSQL", "REST APIs", "RBAC"],
  },
];

const capabilities = [
  {
    number: "01",
    title: "Shopify & ecommerce",
    text: "High-converting storefronts, custom Shopify integrations, and the backend systems that keep commerce moving.",
    skills: ["Shopify API", "Liquid", "Payments", "Storefronts"],
  },
  {
    number: "02",
    title: "Headless websites",
    text: "Fast, SEO-ready Next.js experiences with flexible commerce and CMS integrations built for long-term growth.",
    skills: ["Next.js", "React", "SEO", "Core Web Vitals"],
  },
  {
    number: "03",
    title: "Backend & delivery",
    text: "Secure APIs, automation, deployment pipelines, and cloud infrastructure that make launches dependable.",
    skills: ["Django", "CI/CD", "Docker", "AWS / GCP"],
  },
];

const socialLinks = [
  {
    label: "Email",
    href: "mailto:gowthamkumarvulluri@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gowthamkumarvulluri/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/gowtham-prog",
    icon: Github,
  },
];

function ExternalLink({ href, children, className = "", ...props }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      className={className}
      href={href}
      {...props}
      {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gowtham Kumar Vulluri",
    url: "https://gowthamkv-full-stack-developer.vercel.app/",
    jobTitle: "Freelance Shopify and Full Stack Developer",
    email: "gowthamkumarvulluri@gmail.com",
    sameAs: [
      "https://www.linkedin.com/in/gowthamkumarvulluri/",
      "https://github.com/gowtham-prog",
    ],
    knowsAbout: [
      "Shopify development",
      "Headless commerce",
      "Shopify API",
      "Django",
      "React",
      "Next.js",
      "Web performance",
      "Ecommerce backend development",
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <section className="hero-shell">
        <div className="site-frame relative z-10">
          <header className="flex items-center justify-between py-7 md:py-9">
            <a className="brand" href="#top" aria-label="Gowtham Kumar Vulluri home">
              <span className="brand-mark">GK</span>
              <span className="hidden text-sm font-semibold tracking-tight sm:block">
                Gowtham Kumar
              </span>
            </a>
            <nav aria-label="Primary navigation" className="flex items-center gap-5 text-sm text-slate-300 sm:gap-7">
              <a className="nav-link" href="#work">Work</a>
              <a className="nav-link" href="#about">About</a>
              <a className="nav-link" href="#contact">Contact</a>
            </nav>
          </header>

          <div id="top" className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow"><Sparkles size={14} /> Available for freelance projects</p>
              <h1>I build Shopify and headless commerce sites that perform.</h1>
              <p className="hero-intro">
                I&apos;m Gowtham Kumar Vulluri, a freelance full-stack developer for ecommerce brands and startups.
                From fast marketing websites to Shopify storefronts and their backend integrations, I take products from build to launch.
              </p>
              <div className="flex flex-wrap gap-3">
                <a className="button-primary" href="#work">
                  Explore my work <ArrowDownRight size={18} />
                </a>
                <ExternalLink
                  className="button-secondary"
                  href="https://drive.google.com/file/d/1CPL08QPt5rVvzEs9Rq7XmqMLCj9TX6Z2/view"
                >
                  <Download size={17} /> Resume
                </ExternalLink>
              </div>
            </div>

            <aside className="hero-profile" aria-label="Developer profile">
              <div className="profile-orbit orbit-one" />
              <div className="profile-orbit orbit-two" />
              <div className="profile-card">
                <div className="avatar">GK</div>
                <div>
                  <p className="profile-name">Gowtham Kumar</p>
                  <p className="profile-role">Freelance Full Stack Developer</p>
                </div>
                <div className="profile-location"><MapPin size={15} /> India · Remote</div>
              </div>
              <div className="floating-note note-top">Storefront <span>+</span> backend delivery</div>
              <div className="floating-note note-bottom">Shopify&nbsp; / &nbsp;Next.js&nbsp; / &nbsp;Django</div>
            </aside>
          </div>

          <div className="hero-footer">
            <p>Shopify, headless commerce, websites, and backend systems.</p>
            <a href="#work" className="scroll-cue">Scroll to explore <ArrowDownRight size={17} /></a>
          </div>
        </div>
      </section>

      <section id="work" className="section section-work">
        <div className="site-frame">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark"><BriefcaseBusiness size={14} /> Selected experience</p>
            <div>
              <h2>Freelance delivery for commerce and modern web products.</h2>
              <p>Recent work spans headless Shopify storefronts, scalable web apps, backend APIs, performance, and release automation.</p>
            </div>
          </div>

          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-card" key={item.company}>
                <div className="experience-index">0{index + 1}</div>
                <div className="experience-main">
                  <div className="experience-title-row">
                    <div>
                      <p className="experience-period">{item.period}</p>
                      <h3>{item.role} <span>at {item.company}</span></h3>
                    </div>
                    <ExternalLink href={item.href} className="circle-link" aria-label={item.href === "#contact" ? "Enquire about a similar project" : `Visit ${item.company}`}>
                      <ArrowUpRight size={20} />
                    </ExternalLink>
                  </div>
                  <p className="experience-summary">{item.summary}</p>
                  <ul className="experience-points">
                    {item.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <div className="tag-row">
                    {item.stack.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section section-capabilities">
        <div className="site-frame">
          <div className="capabilities-intro">
            <p className="eyebrow"><Code2 size={14} /> Freelance services</p>
            <h2>What I can build for your business.</h2>
            <p>One technical partner for the customer-facing experience, the integrations behind it, and a reliable route to production.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <article className="capability-card" key={capability.number}>
                <span className="capability-number">{capability.number}</span>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
                <div className="tag-row">
                  {capability.skills.map((skill) => <span className="tag tag-light" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="site-frame">
          <div className="contact-card">
            <div>
              <p className="eyebrow"><Sparkles size={14} /> Let&apos;s build</p>
              <h2>Need a website, Shopify build, or backend that&apos;s ready to ship?</h2>
              <p>I work with startups and ecommerce teams on focused freelance engagements - from a fast storefront refresh to a fully headless commerce build.</p>
            </div>
            <a className="contact-email" href="mailto:gowthamkumarvulluri@gmail.com">
              gowthamkumarvulluri@gmail.com <ArrowUpRight size={21} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-frame flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gowtham Kumar Vulluri</p>
          <div className="flex gap-5">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <ExternalLink href={href} key={label} className="footer-link">
                <Icon size={16} /> {label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
