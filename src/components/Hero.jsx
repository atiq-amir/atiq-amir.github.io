
import "./css/Hero.css";

function Hero() {
  return (
    <section className="hero-section" id="home">

      {/* Animated Background */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-container">

        {/* =====================================================
            LEFT CONTENT
        ===================================================== */}
        <div className="hero-content">

          {/* Availability Badge */}
          <div className="availability">
            <span className="availability-dot"></span>
            Available for Work & Collaboration
          </div>

          {/* Main Heading */}
          <h1>
            Hi, I'm{" "}
            <span className="hero-name">
              Atiq Aamir
            </span>
            <br />

            <span className="hero-title">
              Software Engineer
            </span>
          </h1>

          {/* Professional Description */}
          <p className="hero-description">
            I design and develop scalable websites, full-stack web
            applications, and custom software solutions using modern
            technologies across multiple development stacks. From
            intuitive user interfaces and secure backend systems to
            database architecture, API integrations, and deployment,
            I transform complex requirements into reliable,
            high-performance digital experiences.
          </p>

          {/* Primary Actions */}
          <div className="hero-buttons">

            <a
              href="#projects"
              className="hero-btn primary-btn"
            >
              Explore My Projects
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/CV.pdf"
              download
              className="hero-btn secondary-btn"
            >
              Download CV
              <span aria-hidden="true">↓</span>
            </a>

          </div>

          {/* Professional & Social Links */}
          <div className="hero-socials">

            <a
              href="https://github.com/atiq-amir"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              GitHub
            </a>

            <span
              className="social-divider"
              aria-hidden="true"
            ></span>

            <a
              href="https://linkedin.com/in/atiq-aamir-36653b36b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              LinkedIn
            </a>

            <span
              className="social-divider"
              aria-hidden="true"
            ></span>

            <a
              href="mailto:atiqqaptech@gmail.com"
              aria-label="Contact me via email"
            >
              Email
            </a>

          </div>

        </div>

        {/* =====================================================
            RIGHT VISUAL — DEVELOPER CODE WINDOW
        ===================================================== */}
        <div className="hero-visual">

          <div className="code-window">

            {/* Code Window Header */}
            <div className="window-header">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="window-title">
                developer.js
              </div>

              <div className="window-space"></div>

            </div>

            {/* Developer Profile Code */}
            <div className="code-content">

              {/* Object Declaration */}
              <div>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span>{" "}
                <span className="code-white">=</span>{" "}
                <span className="code-yellow">{"{"}</span>
              </div>

              {/* Developer Name */}
              <div className="code-indent">
                <span className="code-blue">name</span>
                <span className="code-white">:</span>{" "}
                <span className="code-green">
                  "Atiq Aamir"
                </span>
                <span className="code-white">,</span>
              </div>

              {/* Professional Role */}
              <div className="code-indent">
                <span className="code-blue">role</span>
                <span className="code-white">:</span>{" "}
                <span className="code-green">
                  "Software Engineer"
                </span>
                <span className="code-white">,</span>
              </div>

              {/* Technology Stacks */}
              <div className="code-indent">
                <span className="code-blue">stacks</span>
                <span className="code-white">:</span>{" "}
                <span className="code-yellow">[</span>
              </div>

              <div className="code-indent-more">
                <span className="code-green">
                  "MERN", "PERN", "MEAN",
                </span>
              </div>

              <div className="code-indent-more">
                <span className="code-green">
                  "ASP.NET Core", "PHP/Laravel", WordPress, Shopify
                </span>
              </div>

              <div className="code-indent">
                <span className="code-yellow">]</span>
                <span className="code-white">,</span>
              </div>

              {/* Technical Expertise */}
              <div className="code-indent">
                <span className="code-blue">technologies</span>
                <span className="code-white">:</span>{" "}
                <span className="code-yellow">{"{"}</span>
              </div>

              {/* Frontend Technologies */}
              <div className="code-indent-more">
                <span className="code-blue">frontend</span>
                <span className="code-white">:</span>{" "}
                <span className="code-yellow">[</span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "React", "Next.js", "Angular",
                </span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "Vue.js", "TypeScript"
                </span>
              </div>

              <div className="code-indent-more">
                <span className="code-yellow">]</span>
                <span className="code-white">,</span>
              </div>

              {/* Backend Technologies */}
              <div className="code-indent-more">
                <span className="code-blue">backend</span>
                <span className="code-white">:</span>{" "}
                <span className="code-yellow">[</span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "Node.js", "Express.js",
                </span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "C#", "ASP.NET Core",
                </span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "PHP", "Laravel"
                </span>
              </div>

              <div className="code-indent-more">
                <span className="code-yellow">]</span>
                <span className="code-white">,</span>
              </div>

              {/* Database Technologies */}
              <div className="code-indent-more">
                <span className="code-blue">databases</span>
                <span className="code-white">:</span>{" "}
                <span className="code-yellow">[</span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "MongoDB", "PostgreSQL",
                </span>
              </div>

              <div
                className="code-indent-more"
                style={{ paddingLeft: "48px" }}
              >
                <span className="code-green">
                  "SQL Server", "MySQL"
                </span>
              </div>

              <div className="code-indent-more">
                <span className="code-yellow">]</span>
              </div>

              {/* Close Technologies Object */}
              <div className="code-indent">
                <span className="code-yellow">{"}"}</span>
                <span className="code-white">,</span>
              </div>

              {/* Development Services */}
              <div className="code-indent">
                <span className="code-blue">builds</span>
                <span className="code-white">:</span>{" "}
                <span className="code-yellow">[</span>
              </div>

              <div className="code-indent-more">
                <span className="code-green">
                  "Websites", "Web Applications",
                </span>
              </div>

              <div className="code-indent-more">
                <span className="code-green">
                  "Custom Software", "REST APIs",
                </span>
              </div>

              <div className="code-indent-more">
                <span className="code-green">
                  "Enterprise Solutions"
                </span>
              </div>

              <div className="code-indent">
                <span className="code-yellow">]</span>
                <span className="code-white">,</span>
              </div>

              {/* Engineering Principles */}
              <div className="code-indent">
                <span className="code-blue">focus</span>
                <span className="code-white">:</span>{" "}
                <span className="code-green">
                  "Quality & Scalability"
                </span>
                <span className="code-white">,</span>
              </div>

              {/* Professional Mindset */}
              <div className="code-indent">
                <span className="code-blue">mindset</span>
                <span className="code-white">:</span>{" "}
                <span className="code-green">
                  "Continuous Innovation"
                </span>
              </div>

              {/* Close Developer Object */}
              <div>
                <span className="code-yellow">{"}"}</span>
                <span className="code-white">;</span>
              </div>

              {/* Animated Cursor */}
              <div className="code-cursor"></div>

            </div>

          </div>

          {/* =====================================================
              FLOATING EXPERTISE CARDS
          ===================================================== */}

          {/* Multi-Stack Development Card */}
          <div className="floating-card card-top">
            <span
              className="floating-icon"
              aria-hidden="true"
            >
              &lt;/&gt;
            </span>

            <div>
              <strong>Multi-Stack Developer</strong>
              <small>Modern & Versatile Technologies</small>
            </div>
          </div>

          {/* Software Engineering Card */}
          <div className="floating-card card-bottom">
            <span
              className="floating-icon"
              aria-hidden="true"
            >
              ✦
            </span>

            <div>
              <strong>End-to-End Development</strong>
              <small>From Concept to Deployment</small>
            </div>
          </div>

          {/* Decorative Orbit */}
          <div
            className="hero-orbit"
            aria-hidden="true"
          >
            <div className="orbit-dot"></div>
          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to the about section"
      >
        <span className="scroll-mouse">
          <span></span>
        </span>

        <span>Scroll to explore</span>
      </a>

    </section>
  );
}

export default Hero;
