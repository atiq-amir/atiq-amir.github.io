import Avatar from "./Avatar";
import RisingWords from "./RisingWords";
import { LAUGH_END, LAUGH_OUT } from "./expressions";
import "./css/Hero.css";

const NAME = "Atiq Aamir";

const tell = (name) => () => window.dispatchEvent(new Event(name));

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-name">
        <h1 className="hero-title" aria-label={NAME}>
          <RisingWords text={NAME} />
        </h1>
        <h2 className="hero-role">Software Engineer</h2>
      </div>

      <div className="hero-body wrap">
        <div className="hero-copy">
          <div className="hero-actions">
            <a href="#projects" className="btn btn-hero btn-outline">
              View projects
            </a>
            <a
              href="/CV.pdf"
              download
              className="btn btn-hero btn-primary"
              onPointerEnter={tell(LAUGH_OUT)}
              onPointerLeave={tell(LAUGH_END)}
              onFocus={tell(LAUGH_OUT)}
              onBlur={tell(LAUGH_END)}
              onClick={tell(LAUGH_OUT)}
            >
              Download CV
            </a>
          </div>
        </div>

        <Avatar />

        <div className="hero-socials">
          <a href="https://github.com/atiq-amir" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/atiq-aamir-36653b36b" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:atiqqaptech@gmail.com">Email</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
