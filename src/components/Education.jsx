import RisingWords from "./RisingWords";
import { useEntrance } from "../hooks/useEntrance";
import "./css/Education.css";

const educationData = [
  {
    degree: "Advanced Diploma in Software Engineering",
    institute: "Aptech Global Learning Solutions",
    duration: "In Progress",
    location: "Karachi, Pakistan",
    status: "Currently Studying",
    cgpa: "3.00 CGPA",
  },
];

const TITLE = "My Education";

function Entry({ item }) {
  const entry = useEntrance();

  return (
    <article className="edu-entry" ref={entry}>
      <div className="edu-main">
        <h3>{item.degree}</h3>
        <p className="edu-institute">{item.institute}</p>
        <dl>
          <div><dt>Status</dt><dd>{item.status}</dd></div>
          <div><dt>Location</dt><dd>{item.location}</dd></div>
        </dl>
      </div>

    </article>
  );
}

function Education() {
  const heading = useEntrance();

  return (
    <section className="education" id="education">
      <div className="wrap">
        <h2 className="edu-title" aria-label={TITLE} ref={heading}>
          <RisingWords text={TITLE} />
        </h2>
        {educationData.map((item) => (
          <Entry key={item.degree} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Education;
