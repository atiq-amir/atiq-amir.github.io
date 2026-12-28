import RisingWords from "./RisingWords";
import { useEntrance } from "../hooks/useEntrance";
import "./css/Experience.css";

const experiences = [
  {
    role: "Junior Full Stack Developer",
    company: "Outbustech",
    duration: "Jul 2026 – August 2026",
    description:
      "Building and maintaining web applications, implementing frontend and backend functionality, and collaborating with cross-functional teams to deliver high-quality software solutions.",
    technologies: [
      "Various Tech Stacks",
      "Various Libraries, Frameworks, and Tools",
      "Various Databases, Libraries, Modules, Packages",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "CODEALPHA",
    duration: "Jul 2026 – August 2026",
    description:
      "Worked on full-stack web development tasks, contributing to modern web applications and implementing frontend and backend functionality using contemporary development technologies.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
  },

  {
    role: "Email Marketing & Management",
    company: "GAOTEK INC.",
    duration: "Feb 2026 – September 2026",
    description:
      "Managed email marketing and related administrative activities with a strong focus on data accuracy, record management, verification, and maintaining consistent quality across tasks.",
    technologies: [
      "Email Management",
      "Data Management",
      "Data Verification",
      "Microsoft Excel",
      "Microsoft Office",
    ],
  },

  {
    role: "Full Stack Developer",
    company: "CODECRAFT INFOTECH",
    duration: "Nov 2025 – Dec 2025",
    description:
      "Gained practical experience in full-stack development while working on web application development tasks and applying frontend and backend technologies in a professional environment.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "PHP",
    ],
  },

  {
    role: "Video Editor",
    company: "Self-Employed / Freelance",
    duration: "Aug 2024 – May 2025",
    description:
      "Created and edited digital video content for freelance projects using modern video editing tools while focusing on quality, presentation, and engaging visual content.",
    technologies: [
      "CapCut",
      "Wondershare Filmora",
      "Video Editing",
    ],
  },
];

function Role({ experience }) {
  const row = useEntrance();

  return (
    <li className="role" ref={row}>
      <div>
        <h3>{experience.company}</h3>
        <p className="role-when">{experience.duration}</p>
      </div>
      <div>
        <h4>{experience.role}</h4>
        <p>{experience.description}</p>
        <ul className="tags" aria-label="Skills and technologies">
          {experience.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function Experience() {
  const heading = useEntrance();

  return (
    <section className="experience" id="experience">
      <div className="wrap">
        <h2 className="giant" aria-label="Experience" ref={heading}>
          <RisingWords text="Experience" />
        </h2>
        <ol className="roles">
          {experiences.map((experience) => (
            <Role key={`${experience.company}-${experience.role}`} experience={experience} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
