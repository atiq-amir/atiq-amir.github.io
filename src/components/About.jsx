import { useEntrance } from "../hooks/useEntrance";
import RisingWords from "./RisingWords";
import "./css/About.css";

const TITLE = "About Me";

function About() {
  const section = useEntrance();

  return (
    <section className="about" id="about" ref={section}>
      <div className="about-block">
        <h2 className="about-title" aria-label={TITLE}>
          <RisingWords text={TITLE} />
        </h2>
        <p className="about-statement">
          I build fast, reliable websites, web apps, mobile apps and other software, from clean
          interfaces to secure backends and smooth deployment.
        </p>
      </div>
    </section>
  );
}

export default About;
