import RisingWords from "./RisingWords";
import { useEntrance } from "../hooks/useEntrance";
import "./css/Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPhp,
  FaLaravel,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaWordpress,
  FaServer,
  FaMicrosoft,
  FaCode,
  FaCloud,
  FaCogs,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      {
        name: "HTML5",
        icon: FaHtml5,
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
      },
      {
        name: "JavaScript",
        icon: FaJs,
      },
      {
        name: "React.js",
        icon: FaReact,
      },
      {
        name: "Bootstrap",
        icon: FaBootstrap,
      },
      {
        name: "WordPress",
        icon: FaWordpress,
      },
    ],
  },

  {
    title: "Backend Development",
    skills: [
      {
        name: "PHP",
        icon: FaPhp,
      },
      {
        name: "Laravel",
        icon: FaLaravel,
      },
      {
        name: "Node.js",
        icon: FaNodeJs,
      },
      {
        name: "Express.js",
        icon: FaServer,
      },
      {
        name: "ASP.NET Core",
        icon: FaCode,
      },
      {
        name: "C#",
        icon: FaCode,
      },
    ],
  },

  {
    title: "Database & Cloud",
    skills: [
      {
        name: "MySQL",
        icon: FaDatabase,
      },
      {
        name: "MS SQL Server",
        icon: FaDatabase,
      },
      {
        name: "MongoDB",
        icon: FaDatabase,
      },
      {
        name: "Azure",
        icon: FaCloud,
      },
    ],
  },

  {
    title: "Real-Time & APIs",
    skills: [
      {
        name: "Socket.io",
        icon: FaServer,
      },
      {
        name: "WebRTC",
        icon: FaCode,
      },
      {
        name: "RESTful APIs",
        icon: FaServer,
      },
      {
        name: "JWT Authentication",
        icon: FaCogs,
      },
    ],
  },

  {
    title: "Tools & Version Control",
    skills: [
      {
        name: "Git",
        icon: FaGitAlt,
      },
      {
        name: "GitHub",
        icon: FaGithub,
      },
      {
        name: "Microsoft Office",
        icon: FaMicrosoft,
      },
      {
        name: "MS Excel",
        icon: FaMicrosoft,
      },
    ],
  },
];

const TITLE = "My Skills";

function SkillCard({ category }) {
  const card = useEntrance();

  return (
    <li className="skill-card" ref={card}>
      <h3>{category.title}</h3>
      <ul className="skill-tiles">
        {category.skills.map(({ name, icon: Icon }, i) => (
          <li key={name} style={{ "--i": i }}>
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

function Skills() {
  const heading = useEntrance();

  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <h2 className="skills-title" aria-label={TITLE} ref={heading}>
          <RisingWords text={TITLE} />
        </h2>

        <ul className="skills-grid">
          {skillCategories.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skills;
