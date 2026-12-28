import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import RisingWords from "./RisingWords";
import { useEntrance } from "../hooks/useEntrance";
import "./css/Contact.css";

const DETAILS = [
  { label: "Email", value: "atiqqaptech@gmail.com", href: "mailto:atiqqaptech@gmail.com" },
  { label: "Phone", value: "+92 335 2562294", href: "tel:+923352562294" },
  { label: "Location", value: "Karachi, Pakistan" },
];

function Contact() {
  const heading = useEntrance();
  const details = useEntrance();
  const actions = useEntrance();

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2 className="giant" aria-label="Contact" ref={heading}>
          <RisingWords text="Contact" />
        </h2>

        <ul className="contact-details" ref={details}>
          {DETAILS.map(({ label, value, href }) => (
            <li key={label}>
              <span>{label}</span>
              {href ? <a href={href}>{value}</a> : <strong>{value}</strong>}
            </li>
          ))}
        </ul>

        <div className="contact-actions" ref={actions}>
          <a href="https://wa.me/923352562294" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
          </a>
          <a href="https://github.com/atiq-amir" target="_blank" rel="noopener noreferrer" className="btn btn-github">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
          <a href="https://linkedin.com/in/atiq-aamir-36653b36b" target="_blank" rel="noopener noreferrer" className="btn btn-linkedin">
            <FaLinkedinIn aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
