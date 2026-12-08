import React, { useState } from "react";
import "./App.css";

const profile = {
  name: "Harshdeep Gorade",
  role: "Full-Stack Developer & Automation Testing Engineer",
  location: "Mumbai, India",
  email: "goradeharshdeep29@gmail.com",
  phone: "+91 8779246114",
  linkedin: "https://www.linkedin.com/in/harshdeep-gorade-b241b2252/",
  github: "https://github.com/Harshdeeep29",
  summary:
    "Full-Stack Developer and Automation Testing Engineer with 1.1+ years of experience building web applications, REST API integrations, and CI/CD-enabled test automation. Experienced with React.js, Spring Boot, PHP, Java, TypeScript, SQL, Selenium, Playwright, UFT, Docker, and Jenkins. Focused on building reliable software and improving quality through thoughtful automation."
};

const experience = [
  {
    role: "Automation Testing Engineer",
    company: "Zensoft",
    client: "Bombay Stock Exchange (BSE) — on Zensoft payroll",
    period: "Sep 2025 – Oct 2026",
    points: [
      "Created automated test scripts with Playwright and UFT, reducing manual testing effort by approximately 40%.",
      "Tested trading scenarios across pre-open, continuous, and closing sessions.",
      "Automated test-suite execution through CI/CD pipelines to support faster, more consistent releases.",
      "Worked with development teams to identify and document defects earlier in the SDLC."
    ]
  },
  {
    role: "PHP Backend Developer",
    company: "YESWEUS",
    period: "Feb 2025 – May 2025",
    points: [
      "Developed and maintained backend logic for three PHP and MySQL projects supporting core business workflows.",
      "Implemented authentication, input validation, and session management.",
      "Built admin dashboards with CRUD functionality and real-time data updates."
    ]
  },
  {
    role: "Frontend Developer Intern",
    company: "IBM",
    period: "Jun 2023 – Jul 2023",
    points: [
      "Developed responsive React.js UI components for a client-facing web application.",
      "Implemented image-upload functionality integrated with a PHP backend.",
      "Collaborated with cross-functional teams using Agile practices."
    ]
  }
];

const projects = [
  {
    name: "Car Rental Web Application",
    label: "Full-stack application",
    stack: ["React.js", "Spring Boot", "PostgreSQL", "Axios", "Bootstrap", "Docker"],
    description:
      "A full-stack vehicle rental platform with JWT-based authentication and separate admin and customer workflows.",
    highlights: [
      "Admin portal for vehicle inventory and booking management.",
      "Customer workflow for document submission and vehicle reservations.",
      "Docker-based containerization for consistent environments."
    ],
    github: "https://github.com/Harshdeeep29/car-rental-app"
  },
  {
    name: "OOHDODO Advertising Website",
    label: "Web application",
    stack: ["PHP", "JavaScript", "AJAX", "MySQL"],
    description:
      "A vendor and administration platform for advertising campaign workflows, with role-based access.",
    highlights: [
      "Vendor and admin portals with distinct permissions.",
      "Product approval workflows and content filtering.",
      "AJAX-powered interactions to improve responsiveness."
    ],
    github: "https://github.com/Harshdeeep29/advertising-agencies-"
  },
  {
    name: "Online Examination Management System",
    label: "Additional GitHub project",
    stack: ["PHP", "MySQL", "HTML", "Bootstrap"],
    description:
      "A web-based examination platform with student and admin portals, exam management, and grading features, based on the public repository description.",
    highlights: [
      "Student and administrator workflows.",
      "Exam management and grading features."
    ],
    github: "https://github.com/Harshdeeep29/Online-Examination-Management-System"
  }
];

const skills = [
  { title: "Programming", items: ["Java", "JavaScript", "TypeScript", "PHP", "SQL", "Python"] },
  { title: "Frameworks & Libraries", items: ["React.js", "Bootstrap", "AJAX", "JPA", "Playwright", "Java Selenium", "MVC Architecture"] },
  { title: "Databases", items: ["MySQL", "PostgreSQL", "Oracle", "phpMyAdmin"] },
  { title: "Web & API", items: ["HTML", "CSS", "REST APIs", "JSON", "Postman", "Axios", "DBMS", "SDLC"] },
  { title: "Testing & DevOps", items: ["Docker", "Jenkins", "Git", "GitHub", "CI/CD", "Selenium", "UFT", "Automation Testing", "Manual Testing"] },
  { title: "Ways of Working", items: ["Problem Solving", "Agile Methodology", "Team Collaboration", "Code Review"] }
];

const certifications = [
  "Cloud Essentials for Developers — IBM",
  "Java Programming Essentials — Coursera"
];

const navItems = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"]
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Harshdeep Gorade home">
          HG<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot"></span> Open to relevant opportunities</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Harshdeep<br /><span>Gorade.</span></h1>
            <h2>{profile.role}</h2>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>Get in touch</a>
            </div>
            <div className="hero-meta">
              <span>{profile.location}</span><span>1.1+ years experience</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative initials graphic">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>
            <div className="art-core">H<span>G</span></div>
            <div className="art-caption"><span>BUILD</span><span>·</span><span>TEST</span><span>·</span><span>IMPROVE</span></div>
            <div className="art-index">01 / DEVELOPER PROFILE</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="01 — INTRODUCTION" title="A little about me" />
          <div className="about-grid">
            <p className="about-lead">I enjoy building useful software—and making sure it works reliably.</p>
            <div className="about-detail">
              <p>{profile.summary}</p>
              <div className="quick-facts">
                <div><strong>01.1+</strong><span>Years of experience<br />as stated in my resume</span></div>
                <div><strong>03</strong><span>Professional<br />experiences</span></div>
                <div><strong>02</strong><span>Certifications<br />listed in my resume</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <SectionHeading eyebrow="02 — CAREER" title="Work experience" description="My professional experience across automation testing and web development." />
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-content">
                  <div className="timeline-top"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="period">{job.period}</span></div>
                  {job.client && <p className="client-note">{job.client}</p>}
                  <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading eyebrow="03 — SELECTED WORK" title="Projects" description="A selection of applications and systems from my resume and existing public GitHub portfolio." />
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-card-top"><span>0{index + 1}</span><span>{project.label}</span></div>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                <ul className="project-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                <a className="text-link" href={project.github} target="_blank" rel="noreferrer">View source on GitHub <span>↗</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading eyebrow="04 — TOOLKIT" title="Technical skills" description="Technologies and practices listed in my current resume." />
          <div className="skills-grid">
            {skills.map(group => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="education">
          <SectionHeading eyebrow="05 — EDUCATION" title="Education & certifications" />
          <div className="education-grid">
            <article className="education-card">
              <span className="card-kicker">2021 — 2025</span>
              <h3>Bachelor of Technology</h3>
              <p className="degree">Information Technology</p>
              <p>Vasantdada Patil Pratishthan's College of Engineering and Visual Arts</p>
              <strong className="gpa">GPA · 7.75 / 10</strong>
              <p className="coursework">Relevant coursework: Data Structures, DBMS, Object-Oriented Programming, SDLC, Web Technologies, Operating Systems.</p>
            </article>
            <article className="education-card">
              <span className="card-kicker">CERTIFICATIONS</span>
              <h3>Continuous learning</h3>
              <ul className="cert-list">{certifications.map(cert => <li key={cert}>{cert}</li>)}</ul>
            </article>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div>
            <span className="eyebrow">06 — CONTACT</span>
            <h2>Let's build<br /><span>something useful.</span></h2>
            <p>Have an opportunity or a project in mind? I'd be happy to connect.</p>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong><b>↗</b></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Connect with me</strong><b>↗</b></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>Explore my repositories</strong><b>↗</b></a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><span>Phone</span><strong>{profile.phone}</strong><b>↗</b></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#top">HG<span>.</span></a>
        <p>Designed and built by Harshdeep Gorade.</p>
        <span>© {new Date().getFullYear()} · All rights reserved</span>
      </footer>
    </div>
  );
}

export default App;
