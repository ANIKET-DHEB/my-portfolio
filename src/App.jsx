import { useState } from "react";

import {
  FaArrowRight,
  FaBars,
  FaTimes,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaExternalLinkAlt,
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaDatabase,
  FaCode,
  FaLaptopCode,
  FaUserTie,
  FaBriefcase,
  FaThLarge,
  FaCloud,
  FaMobileAlt,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiBootstrap,
  SiVite,
  SiNodedotjs,
  SiNetlify,
  SiFirebase,
} from "react-icons/si";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="portfolio">

      {/* =========================================
          NAVBAR
      ========================================= */}

      <header className="navbar">
        <div className="nav-container">

          <a
            href="#home"
            className="brand"
            onClick={closeMenu}
          >
            ANIKET<span>.DEV</span>
          </a>

          <nav
            className={`nav-links ${
              menuOpen ? "nav-open" : ""
            }`}
          >
            <a href="#home" onClick={closeMenu}>
              Home
            </a>

            <a href="#about" onClick={closeMenu}>
              About
            </a>

            <a href="#skills" onClick={closeMenu}>
              Skills
            </a>

            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>

            <a href="#experience" onClick={closeMenu}>
              Experience
            </a>

            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>

            <a
              href="#contact"
              className="nav-hire"
              onClick={closeMenu}
            >
              Let's Talk
            </a>
          </nav>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </header>


      {/* =========================================
          MAIN
      ========================================= */}

      <main>

        {/* =========================================
            HERO
        ========================================= */}

        <section id="home" className="hero">

          <div className="hero-grid-bg"></div>

          <div className="hero-container">

            <div className="hero-left">

              <div className="availability">
                <span></span>
                Available for opportunities
              </div>

              <p className="hero-intro">
                Hello, I'm
              </p>

              <h1>
                Aniket
                <span> Dheb.</span>
              </h1>

              <h2>
                Frontend Developer
              </h2>

              <p className="hero-description">
                I create responsive, modern and
                user-focused web applications using
                React, JavaScript and modern frontend
                technologies.
              </p>

              <div className="hero-actions">

                <a
                  href="#projects"
                  className="btn-primary"
                >
                  View My Work
                  <FaArrowRight />
                </a>

                <a
                  href="#contact"
                  className="btn-outline"
                >
                  Let's Connect
                </a>

              </div>

              <div className="hero-socials">

                <a
                  href="https://github.com/ANIKET-DHEB"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/aniket-dheb-569195283/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="mailto:aniketdheb22@gmail.com"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>

              </div>

            </div>


            {/* =====================================
                CODE WINDOW
            ===================================== */}

            <div className="hero-right">

              <div className="code-window">

                <div className="window-top">

                  <div className="window-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <span className="window-title">
                    developer.js
                  </span>

                </div>

                <div className="code-content">

                  <div>
                    <span className="code-purple">
                      const
                    </span>{" "}

                    <span className="code-blue">
                      developer
                    </span>{" "}
                    = {"{"}
                  </div>

                  <div className="code-indent">
                    <span className="code-green">
                      name:
                    </span>{" "}

                    <span className="code-yellow">
                      "Aniket Dheb"
                    </span>
                    ,
                  </div>

                  <div className="code-indent">
                    <span className="code-green">
                      role:
                    </span>{" "}

                    <span className="code-yellow">
                      "Frontend Developer"
                    </span>
                    ,
                  </div>

                  <div className="code-indent">
                    <span className="code-green">
                      stack:
                    </span>{" "}
                    [
                  </div>

                  <div className="code-double-indent">
                    <span className="code-yellow">
                      "React"
                    </span>
                    ,
                  </div>

                  <div className="code-double-indent">
                    <span className="code-yellow">
                      "JavaScript"
                    </span>
                    ,
                  </div>

                  <div className="code-double-indent">
                    <span className="code-yellow">
                      "Node.js"
                    </span>
                    ,
                  </div>

                  <div className="code-double-indent">
                    <span className="code-yellow">
                      "MongoDB"
                    </span>
                  </div>

                  <div className="code-indent">
                    ],
                  </div>

                  <div className="code-indent">
                    <span className="code-green">
                      passion:
                    </span>{" "}

                    <span className="code-yellow">
                      "Building great UI"
                    </span>
                  </div>

                  <div>
                    {"}"};
                  </div>

                  <br />

                  <div>
                    <span className="code-purple">
                      developer
                    </span>
                    .
                    <span className="code-blue">
                      build
                    </span>
                    ();
                  </div>

                  <div className="code-cursor">
                    _
                  </div>

                </div>

              </div>

              <div className="floating-tech tech-react">
                <FaReact />
              </div>

              <div className="floating-tech tech-js">
                <FaJs />
              </div>

              <div className="floating-tech tech-code">
                <FaCode />
              </div>

            </div>

          </div>


          {/* =====================================
              HERO STATS
          ===================================== */}

          <div className="hero-stats">

            <div className="stat">
              <strong>3+</strong>
              <span>Projects Built</span>
            </div>

            <div className="stat">
              <strong>6+</strong>
              <span>Months Experience</span>
            </div>

            <div className="stat">
              <strong>React</strong>
              <span>Primary Frontend</span>
            </div>

            <div className="stat">
              <strong>MERN</strong>
              <span>Full Stack Project</span>
            </div>

          </div>

        </section>


        {/* =========================================
            ABOUT
        ========================================= */}

        <section id="about" className="section about">

          <div className="section-container">

            <div className="section-label">
              01 / ABOUT
            </div>

            <div className="about-grid">

              <div>

                <h2 className="section-title">
                  Building interfaces
                  <span> people enjoy using.</span>
                </h2>

              </div>

              <div className="about-text">

                <p>
                  I'm a Frontend Developer passionate
                  about creating clean, responsive and
                  user-friendly web experiences.
                </p>

                <p>
                  I work primarily with React,
                  JavaScript, HTML and CSS, and I also
                  have experience building full-stack
                  applications using the MERN stack.
                </p>

                <p>
                  I enjoy turning ideas into functional
                  products and continuously improving
                  my development skills through
                  real-world projects.
                </p>

                <div className="about-info">

                  <div>
                    <FaLaptopCode />
                    <span>
                      Frontend Development
                    </span>
                  </div>

                  <div>
                    <FaCode />
                    <span>
                      Responsive Web Design
                    </span>
                  </div>

                  <div>
                    <FaDatabase />
                    <span>
                      MERN Applications
                    </span>
                  </div>

                  <div>
                    <FaUserTie />
                    <span>
                      Problem Solving
                    </span>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            SKILLS
        ========================================= */}

        <section id="skills" className="section skills">

          <div className="section-container">

            <div className="section-label">
              02 / SKILLS
            </div>

            <div className="skills-header">

              <h2 className="section-title">
                My <span>Skills.</span>
              </h2>

              <p>
                Technologies and tools I use to
                build modern web applications.
              </p>

            </div>


            <div className="skills-categories">

              {/* =====================================
                  CORE LANGUAGES
              ===================================== */}

              <div className="skill-category">

                <h3>
                  <FaCode />
                  Core Languages & Markup
                </h3>

                <div className="skill-tags">

                  <span className="skill-html">
                    <FaHtml5 />
                    HTML5
                  </span>

                  <span className="skill-css">
                    <FaCss3Alt />
                    CSS3
                  </span>

                  <span className="skill-js">
                    <FaJs />
                    JavaScript
                  </span>

                </div>

              </div>


              {/* =====================================
                  FRAMEWORKS
              ===================================== */}

              <div className="skill-category">

                <h3>
                  <FaReact />
                  Frameworks, Libraries & CSS Tools
                </h3>

                <div className="skill-tags">

                  <span className="skill-react">
                    <FaReact />
                    React.js
                  </span>

                  <span className="skill-bootstrap">
                    <SiBootstrap />
                    Bootstrap
                  </span>

                  <span className="skill-tailwind">
                    <SiTailwindcss />
                    Tailwind CSS
                  </span>

                  <span className="skill-flexbox">
                    <FaThLarge />
                    Flexbox
                  </span>

                </div>

              </div>


              {/* =====================================
                  DEVELOPMENT TOOLS
              ===================================== */}

              <div className="skill-category">

                <h3>
                  <FaLaptopCode />
                  Development Tools & Platforms
                </h3>

                <div className="skill-tags">

                  <span className="skill-git">
                    <FaGitAlt />
                    Git
                  </span>

                  <span className="skill-github">
                    <FaGithub />
                    GitHub
                  </span>

                  <span className="skill-vscode">
                    <FaCode />
                    Visual Studio Code
                  </span>

                  <span className="skill-vite">
                    <SiVite />
                    Vite
                  </span>

                  <span className="skill-netlify">
                    <SiNetlify />
                    Netlify
                  </span>

                  <span className="skill-firebase">
                    <SiFirebase />
                    Firebase Studio
                  </span>

                  <span className="skill-render">
                    <FaCloud />
                    Render
                  </span>

                </div>

              </div>


              {/* =====================================
                  BACKEND & DATABASE
              ===================================== */}

              <div className="skill-category">

                <h3>
                  <FaDatabase />
                  Backend & Database
                </h3>

                <div className="skill-tags">

                  <span className="skill-mongodb">
                    <SiMongodb />
                    MongoDB
                  </span>

                  <span className="skill-node">
                    <SiNodedotjs />
                    Node.js
                  </span>

                  <span className="skill-express">
                    <SiExpress />
                    Express.js
                  </span>

                  <span className="skill-api">
                    <FaDatabase />
                    REST APIs
                  </span>

                  <span className="skill-pwa">
                    <FaMobileAlt />
                    PWA
                  </span>

                  <span className="skill-firebase">
                    <SiFirebase />
                    Google Firebase
                  </span>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            PROJECTS
        ========================================= */}

        <section id="projects" className="section projects">

          <div className="section-container">

            <div className="section-label">
              03 / PROJECTS
            </div>

            <div className="section-heading-row">

              <h2 className="section-title">
                Things I've <span>built.</span>
              </h2>

              <p>
                Real projects that showcase my
                frontend and full-stack development
                skills.
              </p>

            </div>


            {/* =====================================
                JOB PORTAL
            ===================================== */}

            <article className="featured-project">

              <div className="featured-info">

                <span className="project-tag">
                  01 / FEATURED PROJECT
                </span>

                <h3>
                  Job Portal
                </h3>

                <p>
                  A full-stack MERN Job Portal built
                  for job seekers and administrators.
                  It includes authentication, job
                  search, filtering, job details,
                  applications, saved jobs, profiles
                  and a complete admin management
                  system.
                </p>

                <div className="project-stack">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MongoDB</span>
                  <span>Vercel</span>
                  <span>Render</span>
                </div>

                <div className="project-actions">

                  <a
                    href="https://job-portal-kappa-topaz-45.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Live Demo
                    <FaExternalLinkAlt />
                  </a>

                  <a
                    href="https://github.com/ANIKET-DHEB/Job-Portal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    GitHub
                    <FaGithub />
                  </a>

                </div>

              </div>


              <div className="featured-visual">

                <div className="browser-window">

                  <div className="browser-bar">
                    <span></span>
                    <span></span>
                    <span></span>

                    <div>
                      job-portal.vercel.app
                    </div>
                  </div>

                  <div className="browser-content">

                    <div className="browser-nav">
                      JOB PORTAL
                    </div>

                    <div className="browser-hero">

                      <small>
                        Find your next opportunity
                      </small>

                      <strong>
                        Find Your
                        <b> Dream Job</b>
                      </strong>

                      <div className="fake-search">
                        🔍 Search for jobs...
                      </div>

                    </div>

                    <div className="fake-cards">
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>

                  </div>

                </div>

              </div>

            </article>


            {/* =====================================
                SWIFTEATS
            ===================================== */}

            <article className="featured-project">

              <div className="featured-info">

                <span className="project-tag">
                  02 / REACT PROJECT
                </span>

                <h3>
                  SwiftEats
                </h3>

                <p>
                  A React-based food delivery
                  application focused on restaurant
                  browsing and food ordering.
                  The project includes restaurant
                  listings, search, filtering, cart
                  management and a responsive user
                  interface.
                </p>

                <div className="project-stack">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>React Router</span>
                  <span>Context API</span>
                </div>

                <div className="project-actions">

                  <a
                    href="https://namaste-react-fzgb.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Live Demo
                    <FaExternalLinkAlt />
                  </a>

                  <a
                    href="https://github.com/ANIKET-DHEB/NAMASTE-REACT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    GitHub
                    <FaGithub />
                  </a>

                </div>

              </div>


              <div className="featured-visual">

                <div className="browser-window">

                  <div className="browser-bar">
                    <span></span>
                    <span></span>
                    <span></span>

                    <div>
                      namaste-react-fzgb.vercel.app
                    </div>
                  </div>

                  <div className="browser-content">

                    <div className="browser-nav">
                      SWIFTEATS
                    </div>

                    <div className="browser-hero">

                      <small>
                        Delicious food, delivered
                      </small>

                      <strong>
                        Order Your
                        <b> Favorite Food</b>
                      </strong>

                      <div className="fake-search">
                        🔍 Search restaurants...
                      </div>

                    </div>

                    <div className="fake-cards">
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>

                  </div>

                </div>

              </div>

            </article>


            {/* =====================================
                PET STORE
            ===================================== */}

            <article className="featured-project">

              <div className="featured-info">

                <span className="project-tag">
                  03 / REACT PROJECT
                </span>

                <h3>
                  Pet Store
                </h3>

                <p>
                  A responsive React-based pet store
                  application with product browsing,
                  cart management, wishlist
                  functionality, login and protected
                  routes.
                </p>

                <div className="project-stack">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>Context API</span>
                  <span>React Router</span>
                </div>

                <div className="project-actions">

                  <a
                    href="https://bold-leavitt-qsx3wl.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Live Demo
                    <FaExternalLinkAlt />
                  </a>

                  <a
                    href="https://github.com/ANIKET-DHEB/bold-leavitt-qsx3wl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    GitHub
                    <FaGithub />
                  </a>

                </div>

              </div>


              <div className="featured-visual">

                <div className="browser-window">

                  <div className="browser-bar">
                    <span></span>
                    <span></span>
                    <span></span>

                    <div>
                      bold-leavitt-qsx3wl.vercel.app
                    </div>
                  </div>

                  <div className="browser-content">

                    <div className="browser-nav">
                      PET STORE
                    </div>

                    <div className="browser-hero">

                      <small>
                        Everything for your pets
                      </small>

                      <strong>
                        Find Something
                        <b> Special</b>
                      </strong>

                      <div className="fake-search">
                        🔍 Search products...
                      </div>

                    </div>

                    <div className="fake-cards">
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>

                  </div>

                </div>

              </div>

            </article>

          </div>

        </section>


        {/* =========================================
            EXPERIENCE
        ========================================= */}

        <section
          id="experience"
          className="section experience"
        >

          <div className="section-container">

            <div className="section-label">
              04 / EXPERIENCE
            </div>

            <div className="experience-heading">

              <h2 className="section-title">
                My <span>journey.</span>
              </h2>

              <p>
                My professional experience and the
                skills I've developed along the way.
              </p>

            </div>


            <div className="experience-timeline">

              <div className="experience-item">

                <div className="experience-marker">

                  <div className="experience-icon">
                    <FaBriefcase />
                  </div>

                </div>


                <div className="experience-card">

                  <div className="experience-card-header">

                    <div>

                      <span className="experience-date">
                        MAY 2025 — NOV 2025
                      </span>

                      <h3>
                        Frontend Developer Intern
                      </h3>

                      <p className="experience-company">
                        Overtures Infotech
                      </p>

                    </div>

                    <span className="experience-badge">
                      Internship
                    </span>

                  </div>


                  <div className="experience-divider"></div>


                  <div className="experience-description">

                    <p>
                      Worked on responsive web
                      interfaces and frontend
                      development using modern web
                      technologies.
                    </p>

                    <ul>

                      <li>
                        <span></span>
                        Developed responsive web
                        interfaces using HTML, CSS,
                        JavaScript and React.
                      </li>

                      <li>
                        <span></span>
                        Built reusable frontend
                        components and responsive
                        layouts.
                      </li>

                      <li>
                        <span></span>
                        Worked with APIs and integrated
                        frontend functionality with
                        backend services.
                      </li>

                      <li>
                        <span></span>
                        Collaborated with the team to
                        improve UI and overall user
                        experience.
                      </li>

                    </ul>

                  </div>


                  <div className="experience-tech">
                    <span>React</span>
                    <span>JavaScript</span>
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>REST APIs</span>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            CONTACT
        ========================================= */}

        <section id="contact" className="contact">

          <div className="contact-glow"></div>

          <div className="contact-container">

            <div className="section-label">
              05 / CONTACT
            </div>

            <h2>
              Let's build something
              <span> great.</span>
            </h2>

            <p>
              I'm currently looking for
              opportunities as a Frontend
              Developer. If you have a project,
              opportunity or just want to connect,
              I'd love to hear from you.
            </p>

            <a
              href="mailto:aniketdheb22@gmail.com"
              className="contact-email"
            >
              <FaEnvelope />
              aniketdheb22@gmail.com
              <FaArrowRight />
            </a>

            <div className="contact-socials">

              <a
                href="https://github.com/ANIKET-DHEB"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/aniket-dheb-569195283/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
                LinkedIn
              </a>

              <a
                href="mailto:aniketdheb22@gmail.com"
              >
                <FaEnvelope />
                Email
              </a>

            </div>

          </div>

        </section>

      </main>


      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="footer">

        <div className="footer-container">

          <span>
            © {new Date().getFullYear()} Aniket Dheb
          </span>

          <span>
            Designed & built with React.
          </span>

        </div>

      </footer>

    </div>
  );
}

export default App;