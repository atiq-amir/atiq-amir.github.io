import whizzboost from "../assets/shots/whizzboost.webp";
import whizzboostSmall from "../assets/shots/small/whizzboost.webp";
import pixeltecharts from "../assets/shots/pixeltecharts.webp";
import pixeltechartsSmall from "../assets/shots/small/pixeltecharts.webp";
import tse from "../assets/shots/tse.webp";
import tseSmall from "../assets/shots/small/tse.webp";
import kernel from "../assets/shots/kernel.webp";
import kernelSmall from "../assets/shots/small/kernel.webp";
import elegant from "../assets/shots/elegant.webp";
import elegantSmall from "../assets/shots/small/elegant.webp";
import clothicc from "../assets/shots/clothicc.webp";
import clothiccSmall from "../assets/shots/small/clothicc.webp";
import portfolio from "../assets/shots/portfolio.webp";
import portfolioSmall from "../assets/shots/small/portfolio.webp";
import careerly from "../assets/shots/careerly.webp";
import careerlySmall from "../assets/shots/small/careerly.webp";
import expenseTracker from "../assets/shots/expense-tracker.webp";
import expenseTrackerSmall from "../assets/shots/small/expense-tracker.webp";
import studentManagement from "../assets/shots/student-management.webp";
import studentManagementSmall from "../assets/shots/small/student-management.webp";

export const projects = [
  // =========================================================
  // 01 — WHIZZBOOST
  // =========================================================
  {
    title: "WhizzBoost",
    category: "Full-Stack / Digital Agency Platform",
    description:
      "A digital marketing agency platform for the UK and European markets, with service showcases, enquiry forms and SEO-friendly pages.",
    image: whizzboost,
    imageSet: `${whizzboostSmall} 640w, ${whizzboost} 1200w`,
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
      "A creative studio website with a filterable art portfolio, fullscreen previews and commission enquiries.",
    image: pixeltecharts,
    imageSet: `${pixeltechartsSmall} 640w, ${pixeltecharts} 1200w`,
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
      "A learning platform for a training institute, with student and admin portals, courses, schedules and events.",
    image: tse,
    imageSet: `${tseSmall} 640w, ${tse} 1200w`,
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
      "A real-time collaboration app with video calls, chat, screen sharing and whiteboards.",
    image: null,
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
      "A team project manager with drag-and-drop Kanban boards, deadlines and live collaboration.",
    image: null,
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
      "A fashion store with a product catalogue, admin dashboard and secure sign-in.",
    image: null,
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
      "A travel management system for organising tour information and daily operations.",
    image: kernel,
    imageSet: `${kernelSmall} 640w, ${kernel} 1200w`,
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
      "A salon management system for services and day-to-day business operations.",
    image: elegant,
    imageSet: `${elegantSmall} 640w, ${elegant} 1200w`,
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
      "A responsive fashion store front with organised collections and easy navigation.",
    image: clothicc,
    imageSet: `${clothiccSmall} 640w, ${clothicc} 1200w`,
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
      "A responsive stationery store front with clear product categories.",
    image: null,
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
      "A developer portfolio covering experience, skills, projects and education.",
    image: portfolio,
    imageSet: `${portfolioSmall} 640w, ${portfolio} 1200w`,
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
      "A career platform interface for exploring job opportunities.",
    image: careerly,
    imageSet: `${careerlySmall} 640w, ${careerly} 1200w`,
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
      "A personal finance app for recording and monitoring income and spending.",
    image: expenseTracker,
    imageSet: `${expenseTrackerSmall} 640w, ${expenseTracker} 1200w`,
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
      "A dashboard for managing student records, courses and academic data.",
    image: studentManagement,
    imageSet: `${studentManagementSmall} 640w, ${studentManagement} 1200w`,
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
