import { FaArrowUp } from "react-icons/fa";
import "./css/Footer.css";

const WORDS = ["Let’s", "build", "together"];

function Footer() {
  let letter = 0;

  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-wave">
          <span className="visually-hidden">{WORDS.join(" ")}</span>
          {WORDS.map((word) => (
            <span className="footer-word" key={word} aria-hidden="true">
              {Array.from(word, (character, i) => (
                <span key={i} style={{ "--n": letter++ }}>{character}</span>
              ))}
            </span>
          ))}
        </p>

        <a href="#home" className="footer-top" aria-label="Back to top">
          <FaArrowUp aria-hidden="true" />
        </a>

        <p className="footer-copy">Designed and developed by Atiq Aamir, with care in every detail.</p>
      </div>
    </footer>
  );
}

export default Footer;
