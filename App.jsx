import React, { useEffect } from "react";

const skills = {
  technical: [
    ["Power BI", 92],
    ["SQL", 88],
    ["Python", 85],
    ["Machine Learning", 82],
    ["Data Science", 84],
    ["Excel", 90],
  ],
  web: [
    ["HTML", 95],
    ["CSS", 90],
    ["JavaScript", 84],
    ["React JS", 80],
  ],
};

const projects = [
  {
    title: "Blood Bank Management System",
    description:
      "Developed a Power BI dashboard to help users locate blood donors and blood availability efficiently.",
    tech: ["Power BI", "Data Visualization", "Dashboard"],
  },
  {
    title: "Disease Prediction System",
    description:
      "Machine Learning project that predicts diseases using trained healthcare datasets.",
    tech: ["Python", "ML", "Healthcare"],
  },
  {
    title: "Fake News Detection",
    description:
      "NLP and Machine Learning based application to identify fake and real news articles.",
    tech: ["NLP", "Machine Learning", "Python"],
  },
  {
    title: "Crop Yield Prediction",
    description:
      "Data Science project that predicts crop yield using agricultural and climate factors.",
    tech: ["Data Science", "Prediction", "Analytics"],
  },
  {
    title: "Hap Track",
    description:
      "Mini project for remembering birthdays and managing important events.",
    tech: ["Productivity", "Web App", "Events"],
  },
];

const certifications = [
  ["fa-solid fa-certificate", "Web Application Development using React JS"],
  ["fa-solid fa-wand-magic-sparkles", "AI Tools Workshop Certification"],
  ["fa-solid fa-people-group", "Smart India Hackathon Participant"],
  ["fa-solid fa-trophy", "Tech Trek Hackathon Participant"],
];

function SectionHeading({ label, title }) {
  return (
    <div className="section-heading" data-aos="fade-up">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
    </div>
  );
}

function SkillGroup({ title, icon, items }) {
  return (
    <article className="glass skill-card" data-aos="fade-up">
      <h3>
        <i className={icon}></i> {title}
      </h3>
      <div className="skill-list">
        {items.map(([name, level]) => (
          <div className="skill" key={name} data-level={level}>
            <div className="skill-head">
              <span>{name}</span>
              <span>{level}%</span>
            </div>
            <div className="skill-bar">
              <span style={{ width: `${level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function InfoCard({ icon, title, text }) {
  return (
    <article className="glass info-card" data-aos="zoom-in">
      <div className="card-icon">
        <i className={icon}></i>
      </div>
      <h3>{title}</h3>
      {text ? <p className="muted">{text}</p> : null}
    </article>
  );
}

export default function App() {
  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: "ease-out-cubic",
      });
    }
  }, []);

  return (
    <div className="page-shell">
      <header className="topbar glass">
        <a className="brand" href="#home">
          <span className="brand-mark">A</span>
          <span className="brand-text">
            <strong>Annie Xavick</strong>
            <small>AI / ML Portfolio</small>
          </span>
        </a>

        <nav className="nav">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="topbar-actions">
          <a className="btn btn-primary" href="#contact">Hire Me</a>
        </div>
      </header>

      <main>
        <section className="hero section hero-single" id="home">
          <div className="hero-copy" data-aos="fade-up">
            <div className="eyebrow">
              <i className="fa-solid fa-circle-nodes"></i>
              Data Analyst | Aspiring Data Scientist
            </div>
            <h1>Annie Xavick Sheriba M</h1>
            <h2>AI & Machine Learning Engineering Student | Data Analyst | Aspiring Data Scientist</h2>
            <p>
              Passionate Computer Science student with skills in Data Science, Artificial Intelligence,
              Machine Learning, Power BI, SQL, and Web Development. Seeking opportunities to apply analytical
              and technical skills while gaining industry experience.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#resume"><i className="fa-solid fa-download"></i> Download Resume</a>
              <a className="btn btn-secondary" href="#contact"><i className="fa-regular fa-paper-plane"></i> Contact Me</a>
            </div>
            <div className="hero-stats">
              <div className="mini-card glass" data-aos="fade-up" data-aos-delay="100">
                <strong>AI / ML</strong>
                <span>Focused student profile</span>
              </div>
              <div className="mini-card glass" data-aos="fade-up" data-aos-delay="200">
                <strong>Power BI</strong>
                <span>Dashboard driven insights</span>
              </div>
              <div className="mini-card glass" data-aos="fade-up" data-aos-delay="300">
                <strong>Web Dev</strong>
                <span>Modern front-end builds</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <SectionHeading label="About Me" title="Building practical AI and analytics solutions" />
          <div className="glass panel about-panel" data-aos="fade-up">
            <div>
              <p>B.E. Artificial Intelligence and Machine Learning</p>
              <p>PPG Institute of Technology (2023 - 2027)</p>
            </div>
            <div>
              <p>Passionate about Data Analytics, Machine Learning, and Business Intelligence</p>
              <p>Strong interest in solving real-world problems using data-driven solutions</p>
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <SectionHeading label="Education" title="Academic foundation and growth" />
          <div className="timeline">
            <article className="timeline-item glass" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">2023 - 2027</span>
                <h3>Bachelor of Engineering in Artificial Intelligence and Machine Learning</h3>
                <p>PPG Institute of Technology</p>
              </div>
            </article>
            <article className="timeline-item glass" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">Higher Secondary Education</span>
                <h3>Our Lady of Snows Matric Higher Secondary School</h3>
                <p>Percentage: 72%</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="skills">
          <SectionHeading label="Skills" title="Tools for analytics, machine learning, and web development" />
          <div className="skills-grid">
            <SkillGroup title="Technical Skills" icon="fa-solid fa-chart-simple" items={skills.technical} />
            <SkillGroup title="Web Development" icon="fa-solid fa-code" items={skills.web} />
          </div>
        </section>

        <section className="section" id="experience">
          <SectionHeading label="Internships" title="Professional experience and industry exposure" />
          <div className="cards-grid">
            <InfoCard icon="fa-solid fa-database" title="Data Science Intern" text="Tech Volt Company - 30 Days - Certified Internship" />
            <InfoCard icon="fa-solid fa-laptop-code" title="Full Stack Development Intern" text="NANDHA Infotech - 30 Days - Certified Internship" />
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading label="Projects" title="Recruiter-friendly portfolio projects" />
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="glass project-card" data-aos="fade-up" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-tags">
                  {project.tech.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="certifications">
          <SectionHeading label="Certifications" title="Achievement cards that build trust" />
          <div className="cards-grid achievements">
            {certifications.map(([icon, title]) => (
              <InfoCard key={title} icon={icon} title={title} />
            ))}
          </div>
        </section>

        <section className="section" id="interests">
          <SectionHeading label="Interest Areas" title="Focused on the right opportunities" />
          <div className="tag-row" data-aos="fade-up">
            {["Data Analytics", "Data Cleaning and Processing", "Business Intelligence", "Machine Learning", "Artificial Intelligence"].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </section>

        <section className="section" id="languages">
          <SectionHeading label="Languages" title="Communication ready" />
          <div className="cards-grid">
            <InfoCard icon="fa-solid fa-language" title="English" />
            <InfoCard icon="fa-solid fa-language" title="Tamil" />
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <SectionHeading label="Contact" title="Let's connect for internships and opportunities" />
          <div className="contact-grid">
            <div className="glass contact-details" data-aos="fade-right">
              <div className="contact-item">
                <i className="fa-solid fa-phone"></i>
                <div>
                  <span>Phone</span>
                  <a href="tel:+916369129997">6369129997</a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fa-regular fa-envelope"></i>
                <div>
                  <span>Email</span>
                  <a href="mailto:sheribaannie@gmail.com">sheribaannie@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fa-solid fa-location-dot"></i>
                <div>
                  <span>Location</span>
                  <p>Tirunelveli, Tamil Nadu</p>
                </div>
              </div>
              <div className="contact-item">
                <i className="fa-brands fa-linkedin-in"></i>
                <div>
                  <span>LinkedIn Profile</span>
                  <a href="https://www.linkedin.com/in/annie-xavick-sheriba-m-315489302/" target="_blank" rel="noreferrer">linkedin.com/in/annie-xavick-sheriba-m-315489302</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer glass">
        <p>© 2026 Annie Xavick Sheriba M. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/annie-xavick-sheriba-m-315489302/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="https://github.com/Sheriba03" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
          <a href="mailto:sheribaannie@gmail.com" aria-label="Email">
            <i className="fa-regular fa-envelope"></i>
          </a>
        </div>
      </footer>
    </div>
  );
}
