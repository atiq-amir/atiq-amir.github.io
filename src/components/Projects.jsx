import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import "./css/Projects.css";

function Projects() {

const projects = [
  // =========================================================
  // 01 — WHIZZBOOST
  // =========================================================
  {
    title: "WhizzBoost",
    category: "Full-Stack / Digital Agency Platform",
    description:
      "Developed a professional eCommerce and digital marketing agency platform targeting the UK and European markets. Features dedicated service pages, interactive service showcases, lead generation workflows, project inquiry forms, responsive navigation, and SEO-friendly architecture. The broader platform includes backend development for role-based authentication and customer management.",
    image: "/assets/images/whizzboost.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "ASP.NET Core Web API",
      "C#",
      "PostgreSQL",
      "Entity Framework Core",
      "ASP.NET Core Identity",
      "JWT",
      "REST APIs",
      "CSS Modules",
      "Lucide React",
    ],
    github: "#",
    demo: "https://whizzboost.com/",
    featured: true,
  },

  // =========================================================
  // 02 — PIXEL TECH ARTS
  // =========================================================
  {
    title: "Pixel Tech Arts",
    category: "Frontend / Creative Studio Website",
    description:
      "Designed and developed a responsive digital art and creative commission website showcasing VTuber models, character designs, illustrations, emotes, logos, and streamer branding. Features an interactive portfolio with category filtering, fullscreen artwork previews, animated interfaces, commission inquiries, email and Discord integration, and SEO-optimized static prerendering.",
    image: "/assets/images/pixeltecharts.png",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "CSS3",
      "React Router",
      "Motion",
      "Static Site Generation",
      "SEO",
      "Hostinger",
    ],
    github: "#",
    demo: "https://pixeltecharts.com/",
    featured: true,
  },

  // =========================================================
  // 03 — TSE LEARNING MANAGEMENT SYSTEM
  // =========================================================
  {
    title: "TSE — Learning Management System",
    category: "Full-Stack / LMS & EdTech Platform",
    description:
      "Developed a comprehensive learning management platform and dynamic public website for an online professional training institute specializing in accounting, taxation, finance, and ERP. Features role-based learning and administrative portals, dynamic course catalogs, mentor profiles, class schedules, events, webinars, student feedback, complaint management, and API-driven content management.",
    image: "/assets/images/tse.png",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
      "JWT",
      "Multer",
      "React Router",
      "Lucide React",
      "CSS3",
      "cPanel",
    ],
    github: "#",
    demo: "https://tseofficial.com.pk/",
    featured: true,
  },

  // =========================================================
  // 04 — SYNCORA
  // =========================================================
  {
    title: "Syncora",
    category: "Full-Stack / Real-Time Collaboration",
    description:
      "Built a real-time video conferencing and collaboration platform featuring multi-participant video calls, instant messaging, screen sharing, file sharing, collaborative whiteboards, and room-based meetings. Implemented secure authentication, peer-to-peer communication, and real-time synchronization.",
    image: "/assets/images/syncora.png",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "WebRTC",
      "Socket.IO",
      "JWT",
    ],
    github: "#",
    demo: "",
    featured: true,
  },

  // =========================================================
  // 05 — SPRINTO
  // =========================================================
  {
    title: "Sprinto",
    category: "Full-Stack / Project Management",
    description:
      "Developed a collaborative project and task management application featuring drag-and-drop Kanban boards, task prioritization, deadlines, team assignments, reusable templates, and real-time collaboration. Designed to streamline project organization and improve team productivity.",
    image: "/assets/images/sprinto.png",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],
    github: "#",
    demo: "",
    featured: true,
  },

  // =========================================================
  // 06 — ARVALUNA
  // =========================================================
  {
    title: "Arvaluna",
    category: "Full-Stack / E-Commerce Platform",
    description:
      "Developed a fashion eCommerce application featuring a structured product catalog, administrative dashboard, product management, image uploads, and secure authentication. Built backend functionality to support efficient management of products and application data.",
    image: "/assets/images/arvaluna.png",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Multer",
      "JWT",
    ],
    github: "#",
    demo: "",
    featured: false,
  },

  // =========================================================
  // 07 — KERNEL TRAVELS
  // =========================================================
  {
    title: "Kernel Travels",
    category: "Full-Stack / Travel Management System",
    description:
      "Developed a travel and tourism management system with a structured web interface and backend architecture for organizing travel-related information and operational workflows.",
    image: "/assets/images/kernel.png",
    technologies: [
      "ASP.NET Core",
      "C#",
    ],
    github: "#",
    demo: "https://kernal.runasp.net/",
    featured: false,
  },

  // =========================================================
  // 08 — ELEGANT SALON
  // =========================================================
  {
    title: "Elegant Salon",
    category: "Full-Stack / Salon Management System",
    description:
      "Developed a web-based salon management system featuring a user-friendly interface, database-driven functionality, and structured management of salon services and business operations.",
    image: "/assets/images/elegant.png",
    technologies: [
      "PHP",
      "MySQL",
    ],
    github: "#",
    demo: "https://elegantsalon.infinityfree.me/?i=1",
    featured: false,
  },

  // =========================================================
  // 09 — CLOTHIC
  // =========================================================
  {
    title: "Clothic",
    category: "Frontend / E-Commerce Website",
    description:
      "Designed and developed a modern fashion eCommerce website featuring responsive layouts, organized product collections, intuitive navigation, and a visually engaging shopping interface optimized for multiple screen sizes.",
    image: "/assets/images/clothicc.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
    ],
    github: "#",
    demo: "https://clothicc.netlify.app/",
    featured: false,
  },

  // =========================================================
  // 10 — UNIVERSAL STATIONERY
  // =========================================================
  {
    title: "Universal Stationery",
    category: "Frontend / E-Commerce Website",
    description:
      "Created a responsive stationery eCommerce website featuring organized product categories, structured product presentation, intuitive navigation, and a clean shopping interface designed for a seamless browsing experience.",
    image: "/assets/images/universal-stationery.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
    ],
    github: "#",
    demo: "",
    featured: false,
  },

  // =========================================================
  // 11 — PERSONAL PORTFOLIO
  // =========================================================
  {
    title: "Personal Portfolio",
    category: "Frontend / Developer Portfolio",
    description:
      "Designed and developed a modern personal developer portfolio showcasing professional experience, technical expertise, featured projects, education, and achievements. Features responsive layouts, reusable components, smooth animations, and a structured professional interface.",
    image: "/assets/images/portfolio.png",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS3",
      "Framer Motion",
    ],
    github: "#",
    demo: "",
    featured: false,
  },

  // =========================================================
  // 12 — CAREERLY
  // =========================================================
  {
    title: "Careerly",
    category: "Frontend / Career Platform",
    description:
      "Designed and developed a modern career-focused web application interface for exploring professional opportunities and organizing career-related information. Features reusable components, responsive layouts, structured navigation, and an intuitive user experience.",
    image: "/assets/images/careerly.png",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS3",
      "React Icons",
    ],
    github: "#",
    demo: "",
    featured: false,
  },

  // =========================================================
  // 13 — EXPENSE TRACKER
  // =========================================================
  {
    title: "Expense Tracker",
    category: "Full-Stack / Financial Management",
    description:
      "Developed a personal finance management application that enables users to record income and expenses, organize financial transactions, and monitor spending through an intuitive dashboard supported by backend data management.",
    image: "/assets/images/expense-tracker.png",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
    ],
    github: "#",
    demo: "",
    featured: false,
  },

  // =========================================================
  // 14 — STUDENT MANAGEMENT SYSTEM
  // =========================================================
  {
    title: "Student Management System",
    category: "Full-Stack / Academic Management",
    description:
      "Built a responsive student management application for maintaining student records, managing course information, and organizing academic data. Features a structured administrative dashboard and REST API integration for efficient data management.",
    image: "/assets/images/student-management.png",
    technologies: [
      "React",
      "JavaScript",
      "CSS3",
      "REST APIs",
      "Database",
    ],
    github: "#",
    demo: "",
    featured: false,
  },
];


  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}
        <div className="projects-heading">

          <div>
            <span className="section-label">
              SELECTED WORK
            </span>

            <h2>
              Things I've <span>built.</span>
            </h2>
          </div>

          <p>
            A selection of full-stack, real-time, e-commerce,
            management, and web development projects built
            using modern technologies.
          </p>

        </div>

        {/* =====================================================
            PROJECTS GRID
        ====================================================== */}
        <div className="projects-grid">

          {projects.map((project, index) => (
            <article
              className={`project-card ${
                project.featured
                  ? "project-featured"
                  : ""
              }`}
              key={project.title}
              style={{
                "--project-index": index,
              }}
            >

              {/* =================================================
                  PROJECT IMAGE
              ================================================== */}
              <div className="project-image-wrapper">

                <img
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  className="project-image"
                  loading="lazy"
                />

                <div className="project-image-overlay">
                  <span>
                    {project.demo
                      ? "VIEW PROJECT"
                      : "PROJECT PREVIEW"}
                  </span>
                </div>

                {/* Project Number */}
                <div className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

              </div>

              {/* =================================================
                  PROJECT CONTENT
              ================================================== */}
              <div className="project-content">

                {/* Category */}
                <div className="project-meta">

                  <span>
                    {project.category}
                  </span>

                  <span className="project-line" />

                </div>

                {/* Title */}
                <h3>
                  {project.title}
                </h3>

                {/* Description */}
                <p>
                  {project.description}
                </p>

                {/* =================================================
                    TECHNOLOGIES
                ================================================== */}
                <div className="project-technologies">

                  {project.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}

                </div>

                {/* =================================================
                    PROJECT LINKS
                ================================================== */}
                <div className="project-links">

                  {/* GitHub */}
                  <a
                    href={
                      project.github !== "#"
                        ? project.github
                        : undefined
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`project-link github-link ${
                      project.github === "#"
                        ? "link-disabled"
                        : ""
                    }`}
                    onClick={(e) => {
                      if (project.github === "#") {
                        e.preventDefault();
                      }
                    }}
                    aria-disabled={
                      project.github === "#"
                    }
                  >

                    <FaGithub />

                    <span>
                      {project.github !== "#"
                        ? "GitHub"
                        : "Not Available Right Now"}
                    </span>

                  </a>

                  {/* Live Demo */}
                  {project.demo ? (

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link demo-link"
                    >

                      <span>
                        Live Demo
                      </span>

                      <FaExternalLinkAlt />

                    </a>

                  ) : (

                    <button
                      type="button"
                      className="project-link demo-link demo-disabled"
                      disabled
                    >

                      <span>
                        Not Available Right Now
                      </span>

                    </button>

                  )}

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* =====================================================
            BOTTOM CTA
        ====================================================== */}
        <div className="projects-bottom">

          <span>
            More projects available on GitHub
          </span>

          <a
            href="https://github.com/atiq-amir"
            target="_blank"
            rel="noopener noreferrer"
          >

            <FaGithub />

            <span>
              View GitHub
            </span>

            <span>
              ↗
            </span>

          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;